import type { TopicModule } from '../types/sandbox';
import { quadraticFountainModule } from './quadratic-fountain';

/**
 * 全局知识点沙盒注册中心
 * 社区开发者新增学科模块时，只需在 src/modules/<your-topic> 实现 TopicModule 接口，并在此数组追加一项即可。
 */
export const TOPIC_MODULES: TopicModule[] = [quadraticFountainModule];
