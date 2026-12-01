// Hover-style effects (cursor trails, spotlights, hover-to-preview) should
// only react to a real mouse. On phones/tablets a finger swipe also fires
// pointer events, which made those effects hijack scrolling.
//
// Checking pointerType per event (rather than screen width) keeps the effects
// working on any device that actually has a mouse — including touchscreen
// laptops — while ignoring touch and pen input.
export function isMousePointer(e: { pointerType?: string }): boolean {
  return e.pointerType === "mouse";
}
