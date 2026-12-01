import { useCallback, useMemo, useState } from "react";
import type { PointerEvent } from "react";
import { isMousePointer } from "../../../shared/utils/pointer";

export function useServiceOverviewViewModel() {
  const [isNight, setIsNight] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const activeNight = useMemo(() => isNight || isHovered, [isNight, isHovered]);

  // Hover preview is mouse-only; on touch, a tap toggles via onClick instead
  // of a swipe accidentally "hovering" the image.
  const onPointerEnter = useCallback((e: PointerEvent) => {
    if (isMousePointer(e)) setIsHovered(true);
  }, []);
  const onPointerLeave = useCallback(() => setIsHovered(false), []);
  const onClick = useCallback(() => {
    setIsNight((prev) => !prev);
    setIsHovered(false);
  }, []);

  return {
    activeNight,
    onPointerEnter,
    onPointerLeave,
    onClick,
  };
}