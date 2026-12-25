'use client';
/**
 * bus.ts — tiny event layer wiring the cursor, menu and page-enter systems
 * across React component boundaries without prop drilling.
 */

export type CursorMode = 'list' | 'big';

export const CURSOR = {
  activate(mode: CursorMode, previewIndex?: number) {
    window.dispatchEvent(
      new CustomEvent('cursor:activate', { detail: { mode, previewIndex } }),
    );
  },
  deactivate() {
    window.dispatchEvent(new CustomEvent('cursor:deactivate'));
  },
  press(down: boolean) {
    window.dispatchEvent(new CustomEvent('cursor:press', { detail: { down } }));
  },
};

export const MENU = {
  open() {
    window.dispatchEvent(new CustomEvent('menu:open'));
  },
  close() {
    window.dispatchEvent(new CustomEvent('menu:close'));
  },
  isOpen: false,
};

/** Fired once the preloader/transition has lifted — pages play their intro. */
export function signalEnter() {
  window.dispatchEvent(new CustomEvent('site:enter'));
}

/** Track whether the page-enter signal already fired this session. */
export const appState = { entered: false };
