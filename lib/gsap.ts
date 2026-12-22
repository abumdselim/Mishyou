'use client';
/**
 * gsap.ts — plugin registration (core + ScrollTrigger).
 * Registered at module scope (client) so page components can create
 * ScrollTrigger tweens in their mount effects — child effects run before
 * the AppShell's boot effect.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };
