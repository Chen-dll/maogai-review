import React from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  ClipboardList,
  Flame,
  Mic,
  Shuffle,
  Sparkles,
  Target,
} from 'lucide-react';
import { ALL_PAPERS, ALL_QUESTIONS } from '../data';
import { KNOWLEDGE_POINTS } from '../data/knowledgeBase';
import { TEACHER_PAGE_NOTES } from '../data/teacherNotes';
import { ExamPaper, StudyStoreState } from '../types/exam';
import { KnowledgeTab } from './KnowledgeHub';
import { TeacherSubTab } from './TeacherFocus';

interface DashboardProps {
  store: StudyStoreState;
  onStartPaper: (paper: ExamPaper, mode: 'exam' | 'practice') => void;
  onStartRandom: (mode: 'exam' | 'practice') => void;
  onGoTeacher: (subTab?: TeacherSubTab) => void;
  onGoKnowledge: (tab?: KnowledgeTab) => void;
  onGoWrongBook: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  store,
  onStartPaper,
  onStartRandom,
  onGoTeacher,
  onGoKnowledge,
  onGoWrongBook,
}) => {
  const activeWrongCount = Object.values(store.wrongBook).filter((w) => !w.mastered).length;
  const masteredKpCount = store.masteredKnowledgeIds.length;
  const teacherCheckedCount = store.checkedTeacherNoteIds.length;
  const bestScore =
    store.attempts.length > 0 ? Math.max(...store.attempts.map((a) => a.totalScore)) : null;

  const audioPaper = ALL_PAPERS.find((p) => p.id === 'audio-focus') ?? ALL_PAPERS[0];
  const realAPaper = ALL_PAPERS.find((p) => p.id === 'real-a') ?? ALL_PAPERS[0];

  return (
    <div className="space-y-6">
      {/* 顶部考情横幅 */}
      <section className="relative overflow-hidden rounded-2xl border border-[#E7DFD3] bg-gradient-to-br from-[#FFFDF9] via-[#FDF7F2] to-[#F8EFE6] p-6 shadow-xs sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-1.5 rounded-2xl bg-[#B91C1C]/10 px-3 py-1.5 text-xs font-semibold leading-snug text-[#991B1B] sm:rounded-full">
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              <span>
                独立「老师重点」一栏（P1–P261/264 + 三大押题）· {ALL_PAPERS.length} 套卷 {ALL_QUESTIONS.length} 题
              </span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-[#1F2329] sm:text-3xl">
              《毛概》期末全真模拟与原声押题工作台
            </h1>
            <p className="text-sm leading-relaxed text-[#57534E]">
              严格对照期末闭卷结构（单选 40×1 + 多选 10×2 + 判断 40×1 = 90 题 / 100 分）。
              老师明确提示<strong>毛泽东思想部分占整卷 90%～95%</strong>，建议先刷完顶部独立一栏<strong>「老师重点」</strong>的 {TEACHER_PAGE_NOTES.length} 条逐页勾画（已对照 2023 版教材 PDF 补齐省略原句）和三大押题清单，再刷满 4 套真题与押题卷。
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                onClick={() => onGoTeacher('pages')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#B91C1C] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#991B1B]"
              >
                <Mic className="h-4 w-4" />
                进入「老师重点」独立一栏
              </button>
              <button
                onClick={() => onStartPaper(audioPaper, 'exam')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#B91C1C]/35 bg-[#FEF2F2] px-4 py-2.5 text-sm font-semibold text-[#991B1B] transition hover:bg-[#FEE2E2]"
              >
                <Flame className="h-4 w-4" />
                刷老师原声押题卷（90 题）
              </button>
              <button
                onClick={() => onStartPaper(realAPaper, 'exam')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#1E3A5F]/25 bg-white px-4 py-2.5 text-sm font-semibold text-[#1E3A5F] transition hover:bg-[#1E3A5F]/5"
              >
                <ClipboardList className="h-4 w-4" />
                考广工真题 A 卷
              </button>
              <button
                onClick={() => onStartRandom('exam')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#D6CCC2] bg-white px-4 py-2.5 text-sm font-semibold text-[#44403C] transition hover:bg-[#F5F0E8]"
              >
                <Shuffle className="h-4 w-4" />
                智能随机组卷
              </button>
            </div>
          </div>

          {/* 真实考卷结构 + 机读卡填涂铁律卡片 */}
          <div className="w-full shrink-0 rounded-xl border border-[#E5DDD2] bg-white/95 p-4 shadow-xs lg:w-80">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#78716C]">
              <span className="whitespace-nowrap">真实考试结构（期末 40% + 平时 60%）</span>
              <span className="whitespace-nowrap rounded bg-[#B91C1C]/10 px-2 py-0.5 font-bold text-[#991B1B]">
                毛思想 90%+
              </span>
            </div>
            <div className="space-y-1.5 text-xs sm:text-sm">
              <div className="flex items-center justify-between">
                <span className="text-[#44403C]">1–40 单项选择题</span>
                <span className="font-mono font-semibold text-[#1F2329]">40 × 1 分 = 40 分</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#44403C]">41–50 多项选择题</span>
                <span className="font-mono font-semibold text-[#B91C1C]">10 × 2 分 = 20 分</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#44403C]">51–90 判断题</span>
                <span className="font-mono font-semibold text-[#1F2329]">40 × 1 分 = 40 分</span>
              </div>
              <div className="mt-2.5 space-y-1 rounded-lg bg-amber-50 p-2.5 text-[11px] leading-relaxed text-amber-950">
                <div className="flex items-center gap-1 font-bold text-amber-800">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-600" />
                  老师考场机读卡填涂铁律：
                </div>
                <p>• 带 <strong>2B 铅笔</strong>；10 位学号从左<strong>顶格填涂</strong>（后 2 格留空）；</p>
                <p>• 右上角「科目」栏务必涂<strong>「毛概」</strong>；多选漏选/多选均 0 分；</p>
                <p>• 判断题无 √×，<strong>正确涂 A、错误涂 B</strong>！</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 项学习进度指标 */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <button
          onClick={() => onGoTeacher('pages')}
          className="cursor-pointer rounded-xl border border-[#DFB4AD] bg-[#FFFDFB] p-4 text-left shadow-xs transition hover:border-[#B91C1C]/60"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-[#991B1B]">
            <span>老师逐页重点已背</span>
            <Mic className="h-4 w-4 text-[#B91C1C]" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-2xl font-bold text-[#B91C1C]">{teacherCheckedCount}</span>
            <span className="text-xs text-[#78716C]">/ {TEACHER_PAGE_NOTES.length} 条</span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#F3E8E5]">
            <div
              className="h-full rounded-full bg-[#B91C1C] transition-all"
              style={{ width: `${Math.round((teacherCheckedCount / TEACHER_PAGE_NOTES.length) * 100)}%` }}
            />
          </div>
        </button>

        <button
          onClick={() => onGoKnowledge('chapters')}
          className="cursor-pointer rounded-xl border border-[#E7DFD3] bg-white p-4 text-left shadow-xs transition hover:border-[#1E3A5F]/40"
        >
          <div className="flex items-center justify-between text-xs font-medium text-[#78716C]">
            <span>已掌握总库考点</span>
            <BookOpen className="h-4 w-4 text-[#1E3A5F]" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-2xl font-bold text-[#1F2329]">{masteredKpCount}</span>
            <span className="text-xs text-[#78716C]">/ {KNOWLEDGE_POINTS.length} 个</span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#EFEAE2]">
            <div
              className="h-full rounded-full bg-[#1E3A5F] transition-all"
              style={{ width: `${Math.round((masteredKpCount / KNOWLEDGE_POINTS.length) * 100)}%` }}
            />
          </div>
        </button>

        <div className="rounded-xl border border-[#E7DFD3] bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between text-xs font-medium text-[#78716C]">
            <span>历史模考最高分</span>
            <Award className="h-4 w-4 text-[#B91C1C]" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-2xl font-bold text-[#1F2329]">{bestScore ?? '--'}</span>
            <span className="text-xs text-[#78716C]">/ 100 分</span>
          </div>
          <p className="mt-2 text-xs text-[#78716C]">已完成 {store.attempts.length} 次交卷测验</p>
        </div>

        <button
          onClick={onGoWrongBook}
          className="cursor-pointer rounded-xl border border-[#E7DFD3] bg-white p-4 text-left shadow-xs transition hover:border-[#B91C1C]/40"
        >
          <div className="flex items-center justify-between text-xs font-medium text-[#78716C]">
            <span>待消灭错题</span>
            <Target className="h-4 w-4 text-[#B91C1C]" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-2xl font-bold text-[#B91C1C]">{activeWrongCount}</span>
            <span className="text-xs text-[#78716C]">题未掌握</span>
          </div>
          <p className="mt-2 text-xs text-[#1E3A5F] underline-offset-2 hover:underline">点击进入错题本重练 →</p>
        </button>
      </section>

      {/* 4 套全真试卷快速入口 */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#1F2329]">
            全真套卷库（{ALL_PAPERS.length} 套完整卷 · 共 {ALL_QUESTIONS.length} 题）
          </h2>
          <span className="text-xs text-[#78716C]">支持「考场计时」与「即时背题」双模式</span>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {ALL_PAPERS.map((paper) => {
            const paperAttempts = store.attempts.filter((a) => a.paperId === paper.id);
            const paperBest =
              paperAttempts.length > 0 ? Math.max(...paperAttempts.map((a) => a.totalScore)) : null;
            const isAudioPaper = paper.id === 'audio-focus';

            return (
              <div
                key={paper.id}
                className={`flex flex-col justify-between rounded-2xl border p-5 shadow-xs transition ${
                  isAudioPaper
                    ? 'border-[#DFB4AD] bg-gradient-to-br from-white to-[#FFF8F6] hover:border-[#B91C1C]/60'
                    : 'border-[#E7DFD3] bg-white hover:border-[#C9BFAF]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-md px-2.5 py-0.5 text-xs font-semibold ${
                        isAudioPaper
                          ? 'bg-[#B91C1C] text-white'
                          : 'bg-[#B91C1C]/10 text-[#991B1B]'
                      }`}
                    >
                      {paper.badge}
                    </span>
                    {paperBest !== null && (
                      <span className="text-xs font-semibold text-emerald-700">最高 {paperBest} 分</span>
                    )}
                  </div>
                  <h3 className="mt-3 text-base font-bold text-[#1F2329]">{paper.title}</h3>
                  <p className="mt-1 text-xs font-medium text-[#1E3A5F]">{paper.subtitle}</p>
                  <p className="mt-2 text-xs leading-relaxed text-[#57534E]">{paper.description}</p>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() => onStartPaper(paper, 'exam')}
                    className={`cursor-pointer rounded-xl px-3 py-2 text-xs font-semibold text-white transition ${
                      isAudioPaper
                        ? 'bg-[#B91C1C] hover:bg-[#991B1B]'
                        : 'bg-[#1E3A5F] hover:bg-[#152B47]'
                    }`}
                  >
                    全真模拟考
                  </button>
                  <button
                    onClick={() => onStartPaper(paper, 'practice')}
                    className="cursor-pointer rounded-xl border border-[#D6CCC2] bg-[#FAF8F5] px-3 py-2 text-xs font-semibold text-[#44403C] transition hover:bg-[#EFEAE2]"
                  >
                    背题刷题模式
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 最近考试记录 */}
      {store.attempts.length > 0 && (
        <section className="rounded-2xl border border-[#E7DFD3] bg-white p-5 shadow-xs">
          <h2 className="mb-3 text-base font-bold text-[#1F2329]">最近交卷记录</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#EFEAE2] text-[#78716C]">
                  <th className="py-2 font-medium">试卷名称</th>
                  <th className="py-2 font-medium">总分</th>
                  <th className="py-2 font-medium">单选/40</th>
                  <th className="py-2 font-medium">多选/20</th>
                  <th className="py-2 font-medium">判断/40</th>
                  <th className="py-2 font-medium">交卷时间</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F5F0E8]">
                {store.attempts.slice(0, 6).map((a) => (
                  <tr key={a.id}>
                    <td className="py-2.5 font-medium text-[#1F2329]">{a.paperTitle}</td>
                    <td className="py-2.5 font-mono font-bold text-[#B91C1C]">{a.totalScore} 分</td>
                    <td className="py-2.5 font-mono text-[#57534E]">{a.singleScore}</td>
                    <td className="py-2.5 font-mono text-[#57534E]">{a.multiScore}</td>
                    <td className="py-2.5 font-mono text-[#57534E]">{a.judgeScore}</td>
                    <td className="py-2.5 text-xs text-[#78716C]">
                      {new Date(a.timestamp).toLocaleString('zh-CN', {
                        month: '2-digit',
                        day: '2-digit',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
};
