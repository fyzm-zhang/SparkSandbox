export type EditionId =
  | 'general' | 'renjiao' | 'beishida' | 'sujiao' | 'suke'
  | 'huke' | 'jiaoke' | 'huashida' | 'zhejiao';

export type SpecificEdition = Exclude<EditionId, 'general'>;
export type SourceId =
  | 'libre' | 'pep8u' | 'pep8x' | 'pep9' | 'huke8' | 'jiaoke8'
  | 'sujiao1' | 'sujiao1x' | 'sujiao3' | 'sujiao5' | 'sujiao5x';

export type Placement = readonly [
  grade: number,
  term: '上' | '下' | '全',
  chapter: string,
  focus: string,
  source: SourceId,
];

export type EditionPlacements = Record<string, Placement>;
