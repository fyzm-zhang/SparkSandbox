import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { PhysicsMechanicsCanvas } from '../engines/PhysicsMechanicsCanvas';
import { getInitialParamsForModule } from '../utils/moduleParams';
import { loadModuleById } from '../modules/registry';

describe('画布显示回归', () => {
  it.each([
    [4, 90, '4.00', '6.0'],
    [4, 30, '2.00', '12.0'],
    [6, 90, '6.00', '4.0'],
  ])('杠杆挂点 %s 格、夹角 %s 度时显示正确力臂和拉力', (dRight, angleDeg, arm, force) => {
    const html = renderToStaticMarkup(
      <PhysicsMechanicsCanvas variant="lever-force-arm"
        params={{ dRight, angleDeg }} onParamChange={() => {}}
        activeQuest={null} isQuestSolved={false} lastChangedKey={null} presetNote={null} />
    );
    expect(html).toContain(arm);
    expect(html).toContain(force);
    expect(html).not.toContain('💡');
    expect(html.match(/真实垂直力臂/g)).toHaveLength(2);
  });

  it('不完整的关卡参数保留其余滑块默认值', async () => {
    const mod = await loadModuleById('phy8-lever-pulley');
    expect(mod).not.toBeNull();
    if (!mod) return;
    const partial = { ...mod, quests: [{ ...mod.quests[0], initialParams: { angleDeg: 30 } }] };
    expect(getInitialParamsForModule(partial, partial.quests[0].id)).toEqual({
      dRight: 4, angleDeg: 30,
    });
  });
});
