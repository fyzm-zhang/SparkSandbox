import React, { useState } from 'react';
import type { ParamControl } from '../types/sandbox';

/** 在同一实验中记录两次参数，帮助观察变量与现象的关系。 */
export const ObservationNotebook: React.FC<{
  controls: ParamControl[];
  values: Record<string, number>;
  observation?: string;
}> = ({ controls, values, observation }) => {
  const [before, setBefore] = useState<Record<string, number> | null>(null);
  const [after, setAfter] = useState<Record<string, number> | null>(null);
  const changed = before && after ? controls.filter((c) =>
    (before[c.key] ?? c.defaultValue) !== (after[c.key] ?? c.defaultValue)) : [];
  const valueText = (snapshot: Record<string, number>, control: ParamControl) =>
    String(snapshot[control.key] ?? control.defaultValue) + (control.unit ?? '');

  return <details className="rounded-3xl border border-slate-200 bg-white p-4">
    <summary className="cursor-pointer font-extrabold text-sm text-slate-900">实验观察记录</summary>
    <p className="mt-2 text-xs text-slate-600">先记录当前状态，再尽量只调一个参数，记录第二次状态，观察图像发生了什么变化。</p>
    <div className="mt-3 flex flex-wrap gap-2">
      <button type="button" className="min-h-[40px] rounded-xl bg-sky-600 px-3 text-xs font-bold text-white"
        onClick={() => { setBefore({ ...values }); setAfter(null); }}>记录第一次</button>
      <button type="button" disabled={!before} className="min-h-[40px] rounded-xl bg-sky-600 px-3 text-xs font-bold text-white disabled:opacity-40"
        onClick={() => setAfter({ ...values })}>记录第二次</button>
      {(before || after) && <button type="button" className="min-h-[40px] rounded-xl bg-slate-100 px-3 text-xs font-bold text-slate-700"
        onClick={() => { setBefore(null); setAfter(null); }}>清除记录</button>}
    </div>
    <div aria-live="polite" className="mt-2 text-xs text-slate-700">
      {before && !after && <p>已记录第一次。调整参数后，再记录第二次。</p>}
      {before && after && <>
        {changed.length === 0 ? <p>两次参数相同，可以调整后重新记录第二次。</p> : <>
          <p className="font-bold">变化的参数：</p>
          <ul className="list-disc pl-5">{changed.map((c) => <li key={c.key}>
            {c.label}：{valueText(before, c)} → {valueText(after, c)}
          </li>)}</ul>
          {changed.length > 1 && <p className="mt-1">本次改变了多个参数，试试只改变一个再比较。</p>}
        </>}
        {observation && <p className="mt-2 text-slate-600">观察线索：{observation}</p>}
      </>}
    </div>
  </details>;
};
