'use client';
/**
 * CursorLayers.tsx — the three lerped cursor ghosts + work-preview strip.
 * Layers chase the pointer at ÷12 (image) / ÷7 (disc) / ÷6 (label) on a
 * single gsap ticker — research: custom-cursor.md. The OS cursor stays
 * visible (reference parity). Hidden ≤540px and on touch.
 */
import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { M } from '@/lib/motion-config';
import { CURSOR } from '@/lib/bus';
import { projects } from '@/content/projects';

export default function CursorLayers() {
  const previewRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const enabled =
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      window.innerWidth > M.cursor.gate &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!enabled) return;

    const preview = previewRef.current!;
    const strip = stripRef.current!;
    const btn = btnRef.current!;
    const label = labelRef.current!;

    // ---- single ticker, three lerp rates -------------------------------
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    const pos = { image: { x: mx, y: my }, btn: { x: mx, y: my }, label: { x: mx, y: my } };

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      dirty = true;
    };
    // the lerp converges: once every layer is within a sub-pixel of the
    // pointer we stop writing transforms entirely — an idle page costs zero.
    let dirty = true;
    const tick = () => {
      if (!dirty) return;
      pos.image.x += (mx - pos.image.x) / M.cursor.lerp.image;
      pos.image.y += (my - pos.image.y) / M.cursor.lerp.image;
      pos.btn.x += (mx - pos.btn.x) / M.cursor.lerp.btn;
      pos.btn.y += (my - pos.btn.y) / M.cursor.lerp.btn;
      pos.label.x += (mx - pos.label.x) / M.cursor.lerp.label;
      pos.label.y += (my - pos.label.y) / M.cursor.lerp.label;

      gsap.set(preview, { x: pos.image.x, y: pos.image.y });
      gsap.set(btn, { x: pos.btn.x, y: pos.btn.y });
      gsap.set(label, { x: pos.label.x, y: pos.label.y });

      if (
        Math.abs(mx - pos.label.x) < 0.05 &&
        Math.abs(my - pos.label.y) < 0.05
      ) {
        dirty = false;
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    gsap.ticker.add(tick);

    // ---- state machine ---------------------------------------------------
    const resize = (el: HTMLElement, size: number) =>
      gsap.to(el, {
        width: size,
        height: size,
        duration: M.cursor.resize,
        ease: 'power3.out',
      });

    const base = () => {
      const target = Math.max(64, Math.min(88, window.innerWidth * 0.055 * 1.48));
      return target;
    };

    let bounced = false;
    const activate = (e: Event) => {
      const { mode, previewIndex } = (e as CustomEvent).detail ?? {};
      const size = mode === 'big' ? base() * M.cursor.bigScale : base();
      resize(btn, size);
      resize(label, size);
      label.classList.add('is-on');

      if (mode === 'list') {
        preview.classList.add('is-active');
        if (typeof previewIndex === 'number' && strip) {
          const count = projects.length;
          gsap.to(strip, {
            yPercent: -(previewIndex * 100) / count,
            duration: 0.6,
            ease: 'power2.inOut',
          });
        }
        if (!bounced) {
          bounced = true;
          gsap.fromTo(
            preview,
            { yPercent: 4 },
            { yPercent: 0, duration: 0.4, ease: 'power2.out' },
          );
        }
      }
    };

    const deactivate = () => {
      resize(btn, 0);
      resize(label, 0);
      label.classList.remove('is-on');
      preview.classList.remove('is-active');
      bounced = false;
    };

    const press = (e: Event) => {
      const { down } = (e as CustomEvent).detail ?? {};
      gsap.to([btn, label], {
        scale: down ? M.cursor.pressScale : 1,
        duration: 0.25,
        ease: 'power3.out',
      });
    };

    const onDown = () => CURSOR.press(true);
    const onUp = () => CURSOR.press(false);

    window.addEventListener('cursor:activate', activate);
    window.addEventListener('cursor:deactivate', deactivate);
    window.addEventListener('cursor:press', press);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('mouseup', onUp);

    return () => {
      window.removeEventListener('mousemove', onMove);
      gsap.ticker.remove(tick);
      window.removeEventListener('cursor:activate', activate);
      window.removeEventListener('cursor:deactivate', deactivate);
      window.removeEventListener('cursor:press', press);
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('mouseup', onUp);
    };
  }, []);

  return (
    <>
      <div className="cursor-preview" ref={previewRef} aria-hidden="true">
        <div className="cursor-preview__inner">
          <div className="cursor-preview__strip" ref={stripRef}>
            {projects.map((p) => (
              <div className="cursor-preview__tile" key={p.slug}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt="" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="cursor-layer cursor-btn" ref={btnRef} aria-hidden="true" />
      <div className="cursor-layer cursor-label" ref={labelRef} aria-hidden="true">
        View
      </div>
    </>
  );
}
