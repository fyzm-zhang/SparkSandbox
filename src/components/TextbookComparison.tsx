import React, { useEffect, useState } from 'react';
import { EDITIONS, EDITION_SOURCES, formatPlacement, loadEditionPlacements } from '../modules/editions';
import type { Placement, SpecificEdition } from '../modules/editions/types';

type ComparisonRow = { id: SpecificEdition; placement?: Placement; failed: boolean };

/** 仅在主动展开时加载各版本的目录数据。 */
export const TextbookComparison: React.FC<{ moduleId: string }> = ({ moduleId }) => {
  const [open, setOpen] = useState(false);
  const [rows, setRows] = useState<ComparisonRow[] | null>(null);
  const [retry, setRetry] = useState(0);
  const grades = rows?.flatMap((row) => row.placement ? [row.placement[0]] : []) ?? [];
  const firstGrade = grades.length ? Math.min(...grades) : 0;
  const lastGrade = grades.length ? Math.max(...grades) : 0;

  useEffect(() => {
    if (!open || rows) return;
    let cancelled = false;
    const editions = EDITIONS.filter((e): e is typeof e & { id: SpecificEdition } => e.id !== 'general');
    Promise.all(editions.map(async ({ id }): Promise<ComparisonRow> => {
      try {
        const placements = await loadEditionPlacements(id);
        return { id, placement: placements[moduleId], failed: false };
      } catch {
        return { id, failed: true };
      }
    })).then((result) => { if (!cancelled) setRows(result); });
    return () => { cancelled = true; };
  }, [open, rows, moduleId, retry]);

  return <div className="mt-2">
    <button type="button" aria-expanded={open} aria-controls="textbook-comparison"
      onClick={() => setOpen((v) => !v)} className="text-xs font-bold text-sky-700 underline underline-offset-2">
      {open ? '收起教材版本对照' : '查看本专题的教材版本对照'}
    </button>
    {open && <section id="textbook-comparison" className="mt-2 rounded-2xl border border-slate-200 bg-white p-3 sm:p-4">
      <h3 className="font-bold text-sm text-slate-900">教材章节对照</h3>
      <p className="mt-1 text-xs text-slate-600">同一知识点可能在不同年级或章节出现。以下只列已整理的关联章节，专题也可能跨章；请以手中教材为准。</p>
      {!rows ? <p role="status" className="mt-2 text-xs text-slate-500">正在加载版本对照…</p> : <>
        {firstGrade !== lastGrade && <p className="mt-2 rounded-lg bg-sky-50 p-2 text-xs text-sky-900">
          已整理的对应章节分布在 {firstGrade} 至 {lastGrade} 年级，学习顺序可能不同。
        </p>}
        <ul className="mt-2 divide-y divide-slate-100">
          {rows.map(({ id, placement, failed }) => <li key={id} className="py-2 text-xs text-slate-700">
            <span className="font-bold text-slate-900">{EDITIONS.find((e) => e.id === id)?.label}</span>{' · '}
            {failed ? '加载失败' : placement ? <>
              {formatPlacement(placement)} <span className="text-slate-500">（关联：{placement[3]}）</span>{' · '}
              <a href={EDITION_SOURCES[placement[4]].url} target="_blank" rel="noreferrer" className="text-sky-700 underline">目录来源</a>
            </> : '章节待核对'}
          </li>)}
        </ul>
        {rows.some((row) => row.failed) && <button type="button" className="text-xs text-sky-700 underline"
          onClick={() => { setRows(null); setRetry((n) => n + 1); }}>重新加载</button>}
      </>}
    </section>}
  </div>;
};
