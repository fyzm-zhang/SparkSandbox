import React, { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { arrangeDiagramLabels, type DiagramNote } from '../utils/diagramLabels';

const OBSERVE_OPTIONS: MutationObserverInit = {
  subtree: true, childList: true, characterData: true, attributes: true,
  attributeFilter: ['x', 'y', 'x1', 'x2', 'y1', 'y2', 'cx', 'cy', 'r', 'rx', 'ry', 'width', 'height',
    'd', 'points', 'transform', 'visibility', 'display', 'opacity', 'fill', 'stroke', 'stroke-width', 'viewBox'],
};

/** 在所有实验画布共用的层处理标注，也跟随画布内部的交互更新。 */
export const DiagramLabelLayout: React.FC<React.PropsWithChildren<{ revision: unknown }>> = ({ children, revision }) => {
  const container = useRef<HTMLDivElement>(null);
  const observer = useRef<MutationObserver | null>(null);
  const lastNotes = useRef('[]');
  const [notes, setNotes] = useState<DiagramNote[]>([]);

  const arrange = useCallback(() => {
    const element = container.current;
    if (!element) return;
    observer.current?.disconnect();
    const next = arrangeDiagramLabels(element);
    observer.current?.observe(element, OBSERVE_OPTIONS);
    const signature = JSON.stringify(next);
    if (signature !== lastNotes.current) {
      lastNotes.current = signature;
      setNotes(next);
    }
  }, []);

  useLayoutEffect(() => {
    const element = container.current;
    if (!element) return;
    let frame = 0;
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => { frame = 0; arrange(); });
    };
    const mutations = new MutationObserver(schedule);
    observer.current = mutations;
    mutations.observe(element, OBSERVE_OPTIONS);
    let width = element.getBoundingClientRect().width;
    const resize = new ResizeObserver(() => {
      const nextWidth = element.getBoundingClientRect().width;
      if (nextWidth !== width) { width = nextWidth; schedule(); }
    });
    resize.observe(element);
    let mounted = true;
    document.fonts?.ready.then(() => { if (mounted) schedule(); });
    return () => {
      mounted = false;
      mutations.disconnect();
      resize.disconnect();
      observer.current = null;
      if (frame) cancelAnimationFrame(frame);
    };
  }, [arrange]);

  // 父组件更新参数时，在浏览器绘制前完成避让。
  useLayoutEffect(() => { arrange(); }, [arrange, revision]);

  return <>
    <div ref={container}>{children}</div>
    {notes.length > 0 && <aside aria-label="图外标注" className="rounded-2xl border border-slate-200 bg-white p-3">
      <p className="text-xs font-bold text-slate-600">图外标注</p>
      <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-700">
        {notes.map((note, index) => <li key={`${index}-${note.text}`} className="flex items-start gap-1.5">
          <span aria-hidden="true" className="mt-1 h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: note.color }} />
          <span>{note.text}</span>
        </li>)}
      </ul>
    </aside>}
  </>;
};
