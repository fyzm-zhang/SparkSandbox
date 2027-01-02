import type { EditionId, EditionPlacements, Placement, SourceId, SpecificEdition } from './types';
import type { GradeId } from '../../types/sandbox';

export const EDITIONS: { id: EditionId; label: string; description: string }[] = [
  { id: 'general', label: '通用专题', description: '按现有数学和物理专题浏览' },
  { id: 'renjiao', label: '人教版', description: '数学目录与人教版物理目录参考' },
  { id: 'beishida', label: '北师大版', description: '已整理部分数学章节' },
  { id: 'sujiao', label: '苏教版', description: '已整理部分小学数学章节' },
  { id: 'suke', label: '苏科版', description: '已整理部分初中数学章节' },
  { id: 'huke', label: '沪科版', description: '数学与部分八年级物理章节' },
  { id: 'jiaoke', label: '教科版', description: '已整理部分八年级物理章节' },
  { id: 'huashida', label: '华师大版', description: '已整理部分初中数学章节' },
  { id: 'zhejiao', label: '浙教版', description: '已整理部分初中数学章节' },
];

export const EDITION_SOURCES: Record<SourceId, { label: string; url: string }> = {
  libre: {
    label: 'LibreMath 教材目录汇编（版本见来源）',
    url: 'https://github.com/itopidea/libremath/blob/main/src/data/textbook-map.yaml',
  },
  pep8u: { label: '人教社物理八上目录（旧版）', url: 'https://www.pep.com.cn/products/jc/czjks/201510/t20151026_1250823.shtml' },
  pep8x: { label: '人教社物理八下目录（旧版）', url: 'https://www.pep.com.cn/products/jc/czjks/201510/t20151026_1250712.shtml' },
  pep9: { label: '人教社物理九年级全一册目录（旧版）', url: 'https://www.pep.com.cn/products/jc/czjks/201510/t20151026_1250822.shtml' },
  huke8: { label: '沪科版八年级物理公开目录', url: 'https://www.yeyulingfeng.com/wendang/91244860.html' },
  jiaoke8: { label: '教科版八下物理公开目录', url: 'https://www.haoduoyun.cc/book/jkb/wuli/8x.shtml' },
  sujiao1: { label: '苏教版一年级上公开目录', url: 'https://www.haoduoyun.cc/book/sjb/shuxue/yinianji_1s/3.shtml' },
  sujiao1x: { label: '苏教版一年级下公开目录', url: 'https://www.haoduoyun.cc/book/sjb/shuxue/yinianji_1x.shtml' },
  sujiao3: { label: '苏教版三年级上公开目录', url: 'https://www.haoduoyun.cc/book/sjb/shuxue/sannianji_3s/2.shtml' },
  sujiao5: { label: '苏教版五年级上公开目录', url: 'https://www.haoduoyun.cc/book/sjb/shuxue/wunianji_5s/2.shtml' },
  sujiao5x: { label: '苏教版五年级下公开目录', url: 'https://www.haoduoyun.cc/book/sjb/shuxue/wunianji_5x/82.shtml' },
};

const loaders: Record<SpecificEdition, () => Promise<{ default: EditionPlacements }>> = {
  renjiao: () => import('./data/renjiao'),
  beishida: () => import('./data/beishida'),
  sujiao: () => import('./data/sujiao'),
  suke: () => import('./data/suke'),
  huke: () => import('./data/huke'),
  jiaoke: () => import('./data/jiaoke'),
  huashida: () => import('./data/huashida'),
  zhejiao: () => import('./data/zhejiao'),
};

export async function loadEditionPlacements(id: SpecificEdition): Promise<EditionPlacements> {
  return (await loaders[id]()).default;
}

export function getEditionLabel(id: EditionId): string {
  return EDITIONS.find((edition) => edition.id === id)?.label ?? '通用专题';
}

export function getPlacementGrade(placement: Placement): GradeId {
  return ('G' + placement[0]) as GradeId;
}

export function formatPlacement(placement: Placement): string {
  const grades = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
  const term = placement[1] === '全' ? '全一册' : placement[1] + '册';
  return grades[placement[0]] + '年级' + term + ' · ' + placement[2];
}

const STORAGE_KEY = 'spark_sandbox_textbook_edition_v1';

export function loadPreferredEdition(): EditionId {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return EDITIONS.find((edition) => edition.id === saved)?.id ?? 'general';
  } catch {
    return 'general';
  }
}

export function savePreferredEdition(id: EditionId): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, id);
  } catch {
    // 存储不可用时仍可在本次访问中切换版本。
  }
}
