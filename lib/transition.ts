'use client';
/**
 * transition.ts — the curtain controller (Barba sync:true semantics, ported).
 *
 * Flow (research §A 4–6):
 *   click internal link → cover .5s power4.in (word rises in)
 *   → router.push → wait for the new route to render
 *   → scroll to top instantly → reveal .8s power3.inOut (hem flattens .85s)
 *   → signalEnter() → page intro plays from 50vh
 *
 * Transform discipline (THE fix for invisible transitions):
 *   GSAP parses CSS transforms into PIXELS, so a CSS `translateY(-101%)`
 *   becomes an internal `y: -909px`. Animating `yPercent` afterwards stacks a
 *   percent component ON TOP of that pixel offset — the curtain sits offscreen
 *   forever and no transition is ever visible. Every animation here therefore
 *   uses fromTo() with an explicit `y: 0` so the pixel channel stays zero and
 *   yPercent is the single source of truth.
 */
import { gsap } from './gsap';
import { M } from './motion-config';
import { signalEnter, appState } from './bus';
import { scrollToTopImmediate, getLenis } from './lenis';

type CurtainRefs = {
  root: HTMLElement | null;
  hem: HTMLElement | null;
  word: HTMLElement | null;
  wordWrap: HTMLElement | null;
};

class TransitionController {
  private refs: CurtainRefs = { root: null, hem: null, word: null, wordWrap: null };
  private wordLabel = '';
  busy = false;
  private pending = false; // waiting for the new route to render
  private coverDone: Promise<void> = Promise.resolve();
  private quick = false;

  bind(root: HTMLElement | null, hem: HTMLElement | null, word: HTMLElement | null, wordWrap: HTMLElement | null) {
    this.refs = { root, hem, word, wordWrap };
    if (root) {
      // Normalize once, while the curtain is in its CSS state. is-loading =
      // preloader owns the first paint (covered); otherwise park it above.
      const covered = document.documentElement.classList.contains('is-loading');
      gsap.set(root, { y: 0, yPercent: covered ? 0 : -101 });
    }
  }

  private get reduced() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  /** Animate the curtain up and away — the preloader exit. */
  async preloaderExit() {
    const { root, hem } = this.refs;
    if (!root || !hem) return;
    // take ownership of the covered position BEFORE dropping the CSS class,
    // so the handoff from `html.is-loading .curtain` to GSAP never snaps.
    gsap.set(root, { y: 0, yPercent: 0 });
    document.documentElement.classList.remove('is-loading');
    const tl = gsap.timeline();
    tl.fromTo(
      root,
      { y: 0, yPercent: 0 },
      {
        yPercent: -101,
        duration: M.preloader.exit.duration,
        ease: M.preloader.exit.ease,
      },
    ).to(
      hem,
      { height: 0, borderRadius: '0 0 0% 0%', duration: M.preloader.hem.duration, ease: M.preloader.hem.ease },
      0.25,
    );
    await tl.then();
    gsap.set(root, { y: 0, yPercent: -101 });
  }

  /** Start a link-driven navigation: cover, then push (caller pushes after). */
  async cover(label: string) {
    if (!this.refs.root) return;
    this.wordLabel = label || '';
    const { root, hem, word, wordWrap } = this.refs;

    gsap.set(hem, { height: '10vh', borderRadius: '0 0 50% 50%' });
    if (this.wordLabel && word && wordWrap) {
      word.textContent = this.wordLabel;
      gsap.set(wordWrap, { autoAlpha: 1 });
      gsap.fromTo(
        word,
        { yPercent: 120 },
        { yPercent: 0, duration: M.transition.word.duration, ease: M.transition.word.ease, delay: 0.18 },
      );
    }
    await gsap
      .fromTo(
        root,
        { y: 0, yPercent: -101 },
        {
          yPercent: 0,
          duration: this.quick ? M.transition.quick.cover : M.transition.cover.duration,
          ease: M.transition.cover.ease,
        },
      )
      .then();
  }

  /** Route rendered → slide the curtain away and release the page. */
  async reveal() {
    const { root, hem, word, wordWrap } = this.refs;
    if (!root || !hem) return;

    const tl = gsap.timeline();
    if (word && wordWrap && this.wordLabel) {
      tl.to(word, { yPercent: -120, duration: 0.45, ease: 'power3.in' }, 0)
        .set(wordWrap, { autoAlpha: 0 }, 0.45);
    }
    tl.fromTo(
      root,
      { y: 0, yPercent: 0 },
      {
        yPercent: -101,
        duration: this.quick ? M.transition.quick.reveal : M.transition.reveal.duration,
        ease: M.transition.reveal.ease,
      },
      0,
    ).to(
      hem,
      {
        height: 0,
        borderRadius: '0 0 0% 0%',
        duration: M.transition.hem.duration,
        ease: M.transition.hem.ease,
      },
      M.transition.hem.delay,
    );
    await tl.then();
    gsap.set(root, { y: 0, yPercent: -101 });
  }

  /**
   * Full navigation: cover → push → (route effect calls onRouteReady) → reveal.
   * `push` performs the router navigation.
   */
  async navigate(label: string, push: () => void) {
    if (this.busy) return;
    this.busy = true;
    this.quick = false;
    this.pending = true;
    document.documentElement.classList.add('is-transitioning');
    window.dispatchEvent(new CustomEvent('menu:close'));

    if (this.reduced) {
      push();
      return; // route effect will settle instantly
    }

    this.coverDone = this.cover(label);
    await this.coverDone;
    push();

    // Safety valve — Barba parity timeout (research §A 6).
    window.setTimeout(() => {
      if (this.pending) {
        this.pending = false;
        void this.settle(true);
      }
    }, M.transition.timeout);
  }

  /** Called by the AppShell route effect right after any navigation push. */
  async onRouteReady() {
    if (!this.pending) return false;
    if (!this.reduced) await this.coverDone;
    this.pending = false;
    await this.settle(this.quick);
    return true;
  }

  /** Back/forward buttons — quick curtain so history feels designed too. */
  async beginQuick() {
    if (this.busy) return;
    this.busy = true;
    this.quick = true;
    this.pending = true;
    this.wordLabel = '';
    document.documentElement.classList.add('is-transitioning');
    if (this.reduced) return;
    this.coverDone = this.cover('');
    await this.coverDone;
  }

  private async settle(quick: boolean) {
    scrollToTopImmediate();
    getLenis()?.resize();
    if (this.reduced) {
      this.finish();
      return;
    }
    await this.reveal();
    this.finish();
  }

  private finish() {
    this.busy = false;
    this.quick = false;
    document.documentElement.classList.remove('is-transitioning');
    window.setTimeout(() => {
      appState.entered = true;
      signalEnter();
    }, this.reduced ? 0 : M.transition.onceInDelay * 1000);
  }

  /** First paint path: preloader already lifted → release intro immediately. */
  enterWithoutPreloader() {
    appState.entered = true;
    signalEnter();
  }
}

export const transition = new TransitionController();
