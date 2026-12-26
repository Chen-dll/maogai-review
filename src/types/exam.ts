export type QuestionType = 'single' | 'multi' | 'judge';

export interface Question {
  id: string;
  paperId: string;
  number: number; // 1-90
  type: QuestionType;
  stem: string;
  options: { key: string; text: string }[]; // 单选/多选 A-D，判断 A(正确)/B(错误)
  answer: string[]; // 单选 ['C']，多选 ['A','B','C']，判断 ['T'] 或 ['F']
  explanation: string;
  chapterId: string; // intro, ch1..ch8
  knowledgeIds: number[]; // 对应 1-42 考点编号
  sourceLabel: string;
}

export interface ExamPaper {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  durationMinutes: number;
  questions: Question[];
}

export interface KnowledgePoint {
  id: number; // 1-42
  chapterId: string;
  title: string;
  textbookPages: string;
  coreText: string; // 原文精讲（包含可挖空关键词）
  keywords: string[]; // 挖空背诵模式自动遮盖的高频词
  pitfalls: string[]; // 易错陷阱与命题套路
  correctionNote?: string; // 勘误或特别提醒
  audioHighlight?: boolean; // 是否为老师92分钟原声录音重点勾画/押题考点
  audioTag?: string; // 录音重点标签（如“录音新增”“原声押题”“极高频坑”）
}

export interface AudioMeetingItem {
  code: string; // 老师口述代码，如 2.1, 6.6, 7.4, 11.3
  name: string;
  year: string;
  coreDecision: string;
  keywords: string[];
  trap: string;
  textbookPage?: string;
}

export interface AudioWorkItem {
  title: string;
  year: string;
  period: string;
  corePoint: string;
  keywords: string[];
  trap: string;
}

export interface AudioPhilosophyItem {
  work: '《实践论》' | '《矛盾论》';
  topic: string;
  coreRule: string;
  keywords: string[];
  classicQuestion: string;
  answerKey: string;
}

export interface TeacherPageNote {
  id: string; // 如 tp-01 .. tp-54
  order: number; // 1..54
  page: string; // 如 "P1", "P18 / P44"
  part: 'mao' | 'zhongte'; // 毛思想(占90%-95%) vs 中特部分(5%-10%)
  chapterCode: string; // 导论 / 第一章 .. 第八章
  title: string;
  content: string; // 老师勾画的原句核心内容
  keywords: string[]; // 支持挖空背诵的关键词
  examTip: string; // 老师原声提醒的考法与一字大坑
  multiTag?: string; // 如 "多选4选4" / "连讲三遍" / "一字定对错"
  relatedKpId?: number; // 关联到核心考点编号
  relatedQuestionIds: string[]; // 精确对应本条单页考点的真题/押题 ID 白名单
}

export interface AudioSprintData {
  examRules: string[];
  weightAlert: string;
  meetings: AudioMeetingItem[];
  extraMeetings: AudioMeetingItem[];
  works: AudioWorkItem[];
  philosophy: AudioPhilosophyItem[];
}

export interface ChapterInfo {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  weightHint: string;
}

export interface QualifierTable {
  id: string;
  title: string;
  subtitle: string;
  mnemonic?: string; // 速记口诀
  columns: [string, string];
  rows: { cue: string; answer: string; note?: string }[];
}

export interface ComparisonMatrix {
  id: string;
  title: string;
  subtitle: string;
  headers: string[];
  rows: string[][];
  tip?: string;
}

export interface ExamAttempt {
  id: string;
  paperId: string;
  paperTitle: string;
  mode: 'exam' | 'practice' | 'random' | 'wrong';
  timestamp: number;
  durationSeconds: number;
  totalScore: number;
  singleScore: number;
  multiScore: number;
  judgeScore: number;
  correctCount: number;
  totalCount: number;
  answers: Record<string, string[]>;
}

export interface WrongRecord {
  questionId: string;
  wrongCount: number;
  lastWrongAnswer: string[];
  lastWrongAt: number;
  mastered: boolean;
}

export interface StudyStoreState {
  attempts: ExamAttempt[];
  wrongBook: Record<string, WrongRecord>;
  bookmarks: string[];
  masteredKnowledgeIds: number[];
  checkedTeacherNoteIds: string[];
}
