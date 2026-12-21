import { expect, vi } from 'vitest';
import '@stencil/vitest';
import { MockNode, serializeNodeToHtml } from '@stencil/core/mock-doc';

// Keep the snapshot format of the former Stencil Jest serializer
// (`<template shadowrootmode="open">`, sorted attributes, `<style>` tags), so
// the snapshots still describe the full rendered output.
expect.addSnapshotSerializer({
  test: (val: any) =>
    val !== undefined &&
    val !== null &&
    ((typeof HTMLElement !== 'undefined' && val instanceof HTMLElement) ||
      val instanceof MockNode),
  serialize: (val: any) =>
    serializeNodeToHtml(val, {
      serializeShadowRoot: true,
      prettyHtml: true,
      outerHtml: true,
    }),
});
const mutationObserverMock = vi.fn(function MutationObserver(callback) {
  this.observe = vi.fn();
  this.disconnect = vi.fn();
  // // Optionally add a trigger() method to manually trigger a change
  this.trigger = (mockedMutationsList) => {
    callback(mockedMutationsList, this);
  };
});

// Mock the global MutationObserver object
global.MutationObserver = mutationObserverMock as any;

// Stencil registers `onKeyDown`-style JSX listeners using the camelCase name unless the
// global window has the matching `onkeydown` property (browsers and the Jest environment
// do). The Vitest mock-doc environment misses them, so define the standard handlers.
const globalEventHandlers = [
  'keydown',
  'keyup',
  'keypress',
  'mousedown',
  'mouseup',
  'mousemove',
  'mouseover',
  'mouseout',
  'mouseenter',
  'mouseleave',
  'pointerdown',
  'pointerup',
  'pointermove',
  'pointerover',
  'pointerout',
  'pointerenter',
  'pointerleave',
  'pointercancel',
  'touchstart',
  'touchend',
  'touchmove',
  'touchcancel',
  'focusin',
  'focusout',
  'contextmenu',
  'dblclick',
  'wheel',
  'dragstart',
  'dragend',
  'dragenter',
  'dragleave',
  'dragover',
  'drop',
  'transitionend',
  'animationend',
];
for (const name of globalEventHandlers) {
  const prop = `on${name}`;
  if (!(prop in window)) {
    (window as any)[prop] = null;
  }
}

// mock-doc has no Web Animations API. Components call `getAnimations()` in timers.
for (const ctor of [Element, HTMLElement, DocumentFragment] as any[]) {
  if (ctor && !ctor.prototype.getAnimations) {
    ctor.prototype.getAnimations = () => [];
  }
}
