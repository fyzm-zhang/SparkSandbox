import { lazy, type ComponentType } from 'react';
import type { TopicCanvasProps } from '../types/sandbox';

/**
 * 画布引擎懒加载：引擎代码拆成独立 chunk，进入对应课时才下载，减小首屏包体积。
 * 用法与原来的 createXxxCanvas(...) 完全一致，模块配置无需改动。
 */
export function lazyCanvas(
  loader: () => Promise<ComponentType<TopicCanvasProps>>
): ComponentType<TopicCanvasProps> {
  return lazy(async () => ({ default: await loader() }));
}
