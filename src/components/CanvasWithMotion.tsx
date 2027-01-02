import React, { useCallback, useLayoutEffect, useRef, useState } from 'react';
import type { ParamControl, TopicCanvasProps } from '../types/sandbox';
import { DiagramLabelLayout } from './DiagramLabelLayout';

const MOTION_KEY = 'spark_sandbox_canvas_motion_v1';
const DURATION_MS = 260;

function readMotionPreference(): boolean {
  try {
    const saved = window.localStorage.getItem(MOTION_KEY);
    if (saved === 'on' || saved === 'off') return saved === 'on';
  } catch {
    // 浏览器禁用本地存储时使用系统设置。
  }
  return !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

function canInterpolate(control: ParamControl): boolean {
  if (control.motion) return control.motion === 'continuous';
  return (control.max - control.min) / control.step > 2;
}

function equalValues(a: Record<string, number>, b: Record<string, number>): boolean {
  const keys = Object.keys(b);
  return Object.keys(a).length === keys.length && keys.every((key) => a[key] === b[key]);
}

function intermediateValues(
  from: Record<string, number>, to: Record<string, number>, controls: ParamControl[], progress: number
): Record<string, number> {
  const result = { ...to };
  for (const control of controls) {
    const start = from[control.key];
    const end = to[control.key];
    if (start === undefined || end === undefined || start === end || !canInterpolate(control)) continue;
    const value = start + (end - start) * progress;
    if (control.motion === 'continuous') {
      result[control.key] = Number(value.toFixed(3));
    } else {
      const quantum = Math.min(1, control.step);
      result[control.key] = Number((start + Math.round((value - start) / quantum) * quantum).toFixed(6));
    }
  }
  return result;
}

interface CanvasWithMotionProps extends TopicCanvasProps {
  controls: ParamControl[];
  Canvas: React.ComponentType<TopicCanvasProps>;
}

/** 画布使用过渡值，题目判定和控制台始终使用用户设置的原始值。 */
export const CanvasWithMotion: React.FC<CanvasWithMotionProps> = ({
  controls, Canvas, params, onParamChange, isQuestSolved, ...canvasProps
}) => {
  const [enabled, setEnabled] = useState(readMotionPreference);
  const [display, setDisplay] = useState(params);
  const [moving, setMoving] = useState(false);
  const [displaySolved, setDisplaySolved] = useState(isQuestSolved);
  const displayed = useRef(params);
  const directUpdate = useRef(false);
  const surface = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!isQuestSolved) setDisplaySolved(false);
    else if (equalValues(display, params)) setDisplaySolved(true);
  }, [isQuestSolved, display, params]);

  useLayoutEffect(() => {
    const from = displayed.current;
    if (equalValues(from, params)) {
      directUpdate.current = false;
      setMoving(false);
      return;
    }
    const direct = directUpdate.current;
    directUpdate.current = false;
    const update = (value: Record<string, number>) => {
      displayed.current = value;
      setDisplay(value);
    };
    const interpolatedChange = controls.some((c) => canInterpolate(c) &&
      from[c.key] !== undefined && params[c.key] !== undefined && from[c.key] !== params[c.key]);

    if (!enabled || direct || !interpolatedChange) {
      update(params);
      setMoving(false);
      // 开关等离散状态立即切换，并给图形一次短暂的视觉反馈。
      if (enabled && !direct && surface.current) {
        const animations = Array.from(surface.current.querySelectorAll('svg'))
          .filter((svg) => !svg.classList.contains('lucide') && typeof svg.animate === 'function')
          .map((svg) => svg.animate([{ opacity: 0.72 }, { opacity: 1 }], { duration: 160 }));
        return () => animations.forEach((animation) => animation.cancel());
      }
      return;
    }

    setMoving(true);
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, Math.max(0, (now - start) / DURATION_MS));
      const eased = 1 - Math.pow(1 - progress, 3);
      update(progress === 1 ? params : intermediateValues(from, params, controls, eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
      else setMoving(false);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [params, controls, enabled]);

  const handleDirectChange = useCallback((key: string, value: number) => {
    directUpdate.current = true;
    onParamChange(key, value);
  }, [onParamChange]);

  const toggleMotion = () => {
    const next = !enabled;
    setEnabled(next);
    try { window.localStorage.setItem(MOTION_KEY, next ? 'on' : 'off'); } catch { /* 可继续使用本次设置。 */ }
  };

  return <div className="space-y-2" data-motion={enabled ? 'on' : 'off'} data-moving={moving ? 'true' : 'false'}>
    <div className="flex justify-end">
      <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 cursor-pointer">
        <input type="checkbox" checked={enabled} onChange={toggleMotion} className="accent-sky-600" />
        参数动态过渡
      </label>
    </div>
    <div ref={surface} className="experiment-visual">
      <DiagramLabelLayout revision={display}>
        <Canvas {...canvasProps} params={display} onParamChange={handleDirectChange}
          isQuestSolved={isQuestSolved && displaySolved} />
      </DiagramLabelLayout>
    </div>
  </div>;
};
