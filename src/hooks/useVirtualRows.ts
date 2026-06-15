"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type RefObject,
} from "react";

interface UseVirtualRowsOptions {
  rowCount: number;
  rowHeight: number;
  overscan?: number;
  containerRef: RefObject<HTMLElement | null>;
}

export function useVirtualRows({
  rowCount,
  rowHeight,
  overscan = 8,
  containerRef,
}: UseVirtualRowsOptions) {
  const [scrollTop, setScrollTop] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(480);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => setViewportHeight(el.clientHeight);
    updateSize();

    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, [containerRef]);

  const onScroll = useCallback(() => {
    const el = containerRef.current;
    if (el) setScrollTop(el.scrollTop);
  }, [containerRef]);

  const { startIndex, endIndex, offsetY, totalHeight } = useMemo(() => {
    const start = Math.max(0, Math.floor(scrollTop / rowHeight) - overscan);
    const visibleCount = Math.ceil(viewportHeight / rowHeight) + overscan * 2;
    const end = Math.min(rowCount - 1, start + visibleCount);
    return {
      startIndex: start,
      endIndex: end,
      offsetY: start * rowHeight,
      totalHeight: rowCount * rowHeight,
    };
  }, [scrollTop, rowHeight, viewportHeight, rowCount, overscan]);

  return {
    startIndex,
    endIndex,
    offsetY,
    totalHeight,
    onScroll,
    viewportHeight,
  };
}
