import { ExamPaper, Question } from '../types/exam';
import { examAudioFocus } from './examAudioFocus';
import { examRealA } from './examRealA';
import { examMockPro } from './examMockPro';
import { examSelfTest } from './examSelfTest';

export const ALL_PAPERS: ExamPaper[] = [examAudioFocus, examRealA, examMockPro, examSelfTest];

export const ALL_QUESTIONS: Question[] = ALL_PAPERS.flatMap((p) => p.questions);

export const QUESTION_MAP: Record<string, Question> = Object.fromEntries(
  ALL_QUESTIONS.map((q) => [q.id, q])
);

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * 按真实考纲配比（单选 40 + 多选 10 + 判断 40 = 90 题 / 100 分）生成智能随机组卷
 */
export function generateRandomExam(): ExamPaper {
  const singles = shuffle(ALL_QUESTIONS.filter((q) => q.type === 'single')).slice(0, 40);
  const multis = shuffle(ALL_QUESTIONS.filter((q) => q.type === 'multi')).slice(0, 10);
  const judges = shuffle(ALL_QUESTIONS.filter((q) => q.type === 'judge')).slice(0, 40);

  const combined = [...singles, ...multis, ...judges].map((q, idx) => ({
    ...q,
    number: idx + 1,
  }));

  return {
    id: `random-${Date.now()}`,
    title: '智能随机全真模拟卷',
    subtitle: `从 ${ALL_QUESTIONS.length} 题总库随机抽取 · 单选40 + 多选10 + 判断40`,
    description: '严格按照真实闭卷考试题型与分值配比不重复抽题（含老师原声押题库），适合考前冲刺反复演练。',
    badge: '随机组卷',
    durationMinutes: 90,
    questions: combined,
  };
}

/**
 * 严格按真题标准判分：单选 1 分，多选全对 2 分（少选/多选/错选均 0 分），判断 1 分
 */
export function isAnswerCorrect(q: Question, userAns: string[] | undefined): boolean {
  if (!userAns || userAns.length === 0) return false;
  const a = [...q.answer].sort().join('');
  const b = [...userAns].sort().join('');
  return a === b;
}

export function gradeExam(questions: Question[], answers: Record<string, string[]>) {
  let singleScore = 0;
  let multiScore = 0;
  let judgeScore = 0;
  let correctCount = 0;

  for (const q of questions) {
    if (isAnswerCorrect(q, answers[q.id])) {
      correctCount += 1;
      if (q.type === 'single') singleScore += 1;
      else if (q.type === 'multi') multiScore += 2;
      else judgeScore += 1;
    }
  }

  return {
    singleScore,
    multiScore,
    judgeScore,
    totalScore: singleScore + multiScore + judgeScore,
    correctCount,
    totalCount: questions.length,
  };
}
