import type React from 'react';

/**
 * 单个可调参数滑块的定义
 */
export interface ParamControl {
  key: string;
  symbol: string;
  label: string;
  description: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  color: string;
  unit?: string;
}

/**
 * 一键体验的预设趣味场景
 */
export interface PresetItem {
  id: string;
  label: string;
  emoji: string;
  values: Record<string, number>;
  note: string;
}

/**
 * 引导式游戏化闯关任务
 */
export interface QuestChallenge {
  id: string;
  level: number;
  title: string;
  story: string;
  goalHint: string;
  /** 切换至该关卡时的起始参数，确保孩子需要亲自动手探究才能过关 */
  initialParams: Record<string, number>;
  /** 实时判定当前参数是否达成挑战 */
  checkSuccess: (params: Record<string, number>) => boolean;
  /** 根据当前参数的实时脚手架温和提示 */
  liveProgressHint: (params: Record<string, number>) => string;
  /** 通关后的正向鼓励语 */
  encouragement: string;
  /** 通关后点破窗户纸的一句大白话原理解析 */
  plainExplanation: string;
}

/**
 * 传入每个知识点可视化画布的通用属性
 */
export interface TopicCanvasProps {
  params: Record<string, number>;
  onParamChange: (key: string, value: number) => void;
  activeQuest: QuestChallenge | null;
  isQuestSolved: boolean;
  lastChangedKey: string | null;
  presetNote: string | null;
}

/**
 * 知识点模块插件标准契约（新增学科/章节只需实现此接口并注册）
 */
export interface TopicModule {
  id: string;
  subject: string;
  grade: string;
  title: string;
  subtitle: string;
  params: ParamControl[];
  presets: PresetItem[];
  quests: QuestChallenge[];
  CanvasComponent: React.ComponentType<TopicCanvasProps>;
}

/**
 * 学习-休息防沉迷计时配置
 */
export interface RhythmConfig {
  studyMinutes: number;
  restMinutes: number;
  strictRest: boolean; // true: 强制护眼锁屏；false: 温和提醒可提前跳过
}
