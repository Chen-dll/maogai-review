import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  LayoutGrid,
  Send,
  XCircle,
} from 'lucide-react';
import { gradeExam, isAnswerCorrect } from '../data';
import { CHAPTERS } from '../data/knowledgeBase';
import { ExamAttempt, ExamPaper, Question } from '../types/exam';

interface ExamWorkspaceProps {
  paper: ExamPaper;
  mode: 'exam' | 'practice';
  bookmarks: string[];
  onToggleBookmark: (qid: string) => void;
  onFinishExam: (attempt: ExamAttempt, wrongEntries: { qid: string; ans: string[] }[]) => void;
  onRecordPracticeWrong: (qid: string, ans: string[]) => void;
  onExit: () => void;
  onJumpToKnowledge: (kpId: number) => void;
}

export const ExamWorkspace: React.FC<ExamWorkspaceProps> = ({
  paper,
  mode,
  bookmarks,
  onToggleBookmark,
  onFinishExam,
  onRecordPracticeWrong,
  onExit,
  onJumpToKnowledge,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [onlyWrongReview, setOnlyWrongReview] = useState(false);
  const [showMobileSheet, setShowMobileSheet] = useState(false);
  const [confirmModal, setConfirmModal] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  // 练习模式下已点击“确认提交本题”的多选题集合
  const [confirmedMulti, setConfirmedMulti] = useState<Record<string, boolean>>({});

  const totalSeconds = paper.durationMinutes * 60;
  const remainingSeconds = Math.max(0, totalSeconds - elapsedSeconds);

  useEffect(() => {
    if (submitted || mode !== 'exam') return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [submitted, mode]);

  const currentQ = paper.questions[currentIdx];
  const userAns = answers[currentQ.id] ?? [];

  const answeredCount = useMemo(
    () => paper.questions.filter((q) => (answers[q.id]?.length ?? 0) > 0).length,
    [paper.questions, answers]
  );
  const unansweredCount = paper.questions.length - answeredCount;

  const isPracticeRevealed =
    mode === 'practice' &&
    (currentQ.type === 'multi' ? Boolean(confirmedMulti[currentQ.id]) : userAns.length > 0);

  const showSolution = submitted || isPracticeRevealed;

  const handleSelectOption = (q: Question, optKey: string) => {
    if (submitted) return;
    if (mode === 'practice' && q.type !== 'multi' && (answers[q.id]?.length ?? 0) > 0) {
      return; // 背题模式单选/判断选定即锁
    }
    if (mode === 'practice' && q.type === 'multi' && confirmedMulti[q.id]) {
      return;
    }

    setAnswers((prev) => {
      const cur = prev[q.id] ?? [];
      let next: string[];
      if (q.type === 'multi') {
        next = cur.includes(optKey) ? cur.filter((k) => k !== optKey) : [...cur, optKey].sort();
      } else {
        next = [optKey];
      }

      if (mode === 'practice' && q.type !== 'multi') {
        if (!isAnswerCorrect(q, next)) {
          onRecordPracticeWrong(q.id, next);
        }
      }
      return { ...prev, [q.id]: next };
    });
  };

  const handleConfirmPracticeMulti = (q: Question) => {
    const cur = answers[q.id] ?? [];
    if (cur.length === 0) return;
    setConfirmedMulti((prev) => ({ ...prev, [q.id]: true }));
    if (!isAnswerCorrect(q, cur)) {
      onRecordPracticeWrong(q.id, cur);
    }
  };

  const doSubmit = () => {
    setConfirmModal(false);
    setSubmitted(true);
    const result = gradeExam(paper.questions, answers);
    const wrongEntries = paper.questions
      .filter((q) => !isAnswerCorrect(q, answers[q.id]))
      .map((q) => ({ qid: q.id, ans: answers[q.id] ?? [] }));

    const attempt: ExamAttempt = {
      id: `att-${Date.now()}`,
      paperId: paper.id,
      paperTitle: paper.title,
      mode: paper.id.startsWith('random-') ? 'random' : paper.id.startsWith('drill-') ? 'wrong' : mode,
      timestamp: Date.now(),
      durationSeconds: elapsedSeconds,
      ...result,
      answers,
    };
    onFinishExam(attempt, wrongEntries);
  };

  const gradeResult = useMemo(() => {
    if (!submitted) return null;
    return gradeExam(paper.questions, answers);
  }, [submitted, paper.questions, answers]);

  const chapterBreakdown = useMemo(() => {
    if (!submitted) return [];
    const map: Record<string, { total: number; correct: number }> = {};
    for (const q of paper.questions) {
      if (!map[q.chapterId]) map[q.chapterId] = { total: 0, correct: 0 };
      map[q.chapterId].total += 1;
      if (isAnswerCorrect(q, answers[q.id])) map[q.chapterId].correct += 1;
    }
    return CHAPTERS.filter((c) => map[c.id]).map((c) => ({
      chapter: c,
      ...map[c.id],
      rate: Math.round((map[c.id].correct / map[c.id].total) * 100),
    }));
  }, [submitted, paper.questions, answers]);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const groupedIndexes = useMemo(() => {
    const groups: { title: string; type: Question['type']; items: { q: Question; idx: number }[] }[] = [
      { title: '一、单选题（1分/题）', type: 'single', items: [] },
      { title: '二、多选题（2分/题）', type: 'multi', items: [] },
      { title: '三、判断题（1分/题）', type: 'judge', items: [] },
    ];
    paper.questions.forEach((q, idx) => {
      if (submitted && onlyWrongReview && isAnswerCorrect(q, answers[q.id])) return;
      const g = groups.find((x) => x.type === q.type);
      if (g) g.items.push({ q, idx });
    });
    return groups.filter((g) => g.items.length > 0);
  }, [paper.questions, submitted, onlyWrongReview, answers]);

  const typeBadge = (t: Question['type']) =>
    t === 'single' ? '单选题 · 1分' : t === 'multi' ? '多选题 · 2分（全对得分）' : '判断题 · 1分';

  const formatAnsDisplay = (q: Question, ans: string[]) =>
    q.type === 'judge' ? (ans[0] === 'T' ? '正确（√）' : '错误（×）') : ans.join('');

  const AnswerSheet = (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs text-[#57534E]">
        <span>
          已答 <strong className="text-[#1F2329]">{answeredCount}</strong> / {paper.questions.length}
        </span>
        <span>未答 {unansweredCount}</span>
      </div>

      {submitted && (
        <label className="flex cursor-pointer items-center gap-2 rounded-lg bg-[#FEF2F2] px-3 py-2 text-xs font-medium text-[#991B1B]">
          <input
            type="checkbox"
            checked={onlyWrongReview}
            onChange={(e) => setOnlyWrongReview(e.target.checked)}
            className="accent-[#B91C1C]"
          />
          仅显示错题（{paper.questions.length - (gradeResult?.correctCount ?? 0)} 题）
        </label>
      )}

      {groupedIndexes.map((group) => (
        <div key={group.type} className="space-y-2">
          <div className="text-xs font-semibold text-[#78716C]">{group.title}</div>
          <div className="grid grid-cols-8 gap-1.5 sm:grid-cols-10 lg:grid-cols-5">
            {group.items.map(({ q, idx }) => {
              const hasAns = (answers[q.id]?.length ?? 0) > 0;
              const isCur = idx === currentIdx;
              const isFlag = Boolean(flagged[q.id]);
              let cls = 'border-[#E5DDD2] bg-[#FAF8F5] text-[#57534E] hover:border-[#1E3A5F]';

              if (submitted) {
                cls = isAnswerCorrect(q, answers[q.id])
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800 font-semibold'
                  : 'border-red-300 bg-red-50 text-red-700 font-semibold';
              } else if (hasAns) {
                cls = 'border-[#1E3A5F] bg-[#1E3A5F] text-white font-semibold';
              }

              return (
                <button
                  key={q.id}
                  onClick={() => {
                    setCurrentIdx(idx);
                    setShowMobileSheet(false);
                  }}
                  className={`relative flex h-8 cursor-pointer items-center justify-center rounded-lg border text-xs transition ${cls} ${
                    isCur ? 'ring-2 ring-[#B91C1C] ring-offset-1' : ''
                  }`}
                >
                  {q.number}
                  {isFlag && (
                    <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-amber-500" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="space-y-5">
      {/* 顶部考场信息条 */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E7DFD3] bg-white px-4 py-3 shadow-xs">
        <div className="flex items-center gap-3">
          <button
            onClick={onExit}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-[#F5F0E8] px-3 py-1.5 text-xs font-semibold text-[#44403C] transition hover:bg-[#E7DFD3]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            返回
          </button>
          <div>
            <div className="text-sm font-bold text-[#1F2329]">{paper.title}</div>
            <div className="text-xs text-[#78716C]">
              {mode === 'exam' ? '全真考场模式（交卷统一判分）' : '即时背题模式（作答即看解析）'}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {mode === 'exam' && !submitted && (
            <div
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs font-bold ${
                remainingSeconds < 600
                  ? 'bg-red-50 text-[#B91C1C]'
                  : 'bg-[#F5F0E8] text-[#1E3A5F]'
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              剩余 {formatTime(remainingSeconds)}
            </div>
          )}

          <button
            onClick={() => setShowMobileSheet((v) => !v)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#D6CCC2] bg-white px-3 py-1.5 text-xs font-semibold text-[#44403C] lg:hidden"
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            答题卡 ({answeredCount}/{paper.questions.length})
          </button>

          {!submitted && (
            <button
              onClick={() => setConfirmModal(true)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#B91C1C] px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#991B1B]"
            >
              <Send className="h-3.5 w-3.5" />
              交卷判分
            </button>
          )}
        </div>
      </div>

      {/* 交卷诊断报告面板 */}
      {submitted && gradeResult && (
        <section className="rounded-2xl border border-[#E7DFD3] bg-gradient-to-br from-white to-[#FDF8F3] p-6 shadow-xs">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-5">
              <div className="flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-2xl bg-[#B91C1C] text-white shadow-sm">
                <span className="font-mono text-3xl font-extrabold">{gradeResult.totalScore}</span>
                <span className="text-[11px] opacity-90">总分 / 100</span>
              </div>
              <div className="space-y-1.5">
                <h2 className="text-lg font-bold text-[#1F2329]">
                  {gradeResult.totalScore >= 85
                    ? '优秀！考纲核心掌握非常扎实'
                    : gradeResult.totalScore >= 70
                    ? '良好！把错题扫一遍即可稳冲高分'
                    : '还需巩固！建议重点复盘下方薄弱章节与错题'}
                </h2>
                <p className="text-xs text-[#57534E]">
                  答对 {gradeResult.correctCount} / {gradeResult.totalCount} 题 · 用时{' '}
                  {formatTime(elapsedSeconds)} · 全部错题已自动收入错题本
                </p>
                <div className="flex flex-wrap gap-2 pt-1 text-xs font-semibold">
                  <span className="rounded-md bg-[#F5F0E8] px-2.5 py-1 text-[#1F2329]">
                    单选：{gradeResult.singleScore} / 40
                  </span>
                  <span className="rounded-md bg-[#FEF2F2] px-2.5 py-1 text-[#991B1B]">
                    多选：{gradeResult.multiScore} / 20
                  </span>
                  <span className="rounded-md bg-[#F0F4F8] px-2.5 py-1 text-[#1E3A5F]">
                    判断：{gradeResult.judgeScore} / 40
                  </span>
                </div>
              </div>
            </div>

            {/* 分章节正确率诊断 */}
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:w-1/2">
              {chapterBreakdown.map(({ chapter, correct, total, rate }) => (
                <div
                  key={chapter.id}
                  className="rounded-xl border border-[#EFEAE2] bg-white px-3 py-2 text-xs"
                >
                  <div className="flex items-center justify-between font-semibold text-[#1F2329]">
                    <span>{chapter.code}</span>
                    <span className={rate >= 80 ? 'text-emerald-700' : rate >= 60 ? 'text-amber-700' : 'text-[#B91C1C]'}>
                      {rate}%
                    </span>
                  </div>
                  <div className="mt-1 text-[11px] text-[#78716C]">
                    对 {correct} / {total} 题
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 主体：左题干 + 右仿真答题卡 */}
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="rounded-2xl border border-[#E7DFD3] bg-white p-5 shadow-xs sm:p-7">
            {/* 题号与操作栏 */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F2ECE3] pb-4">
              <div className="flex items-center gap-2">
                <span className="rounded-lg bg-[#1E3A5F] px-2.5 py-1 font-mono text-xs font-bold text-white">
                  第 {currentQ.number} 题
                </span>
                <span className="rounded-lg bg-[#FAF8F5] px-2.5 py-1 text-xs font-semibold text-[#57534E]">
                  {typeBadge(currentQ.type)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setFlagged((p) => ({ ...p, [currentQ.id]: !p[currentQ.id] }))}
                  className={`inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                    flagged[currentQ.id]
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-[#FAF8F5] text-[#78716C] hover:bg-[#EFEAE2]'
                  }`}
                >
                  <Flag className="h-3.5 w-3.5" />
                  {flagged[currentQ.id] ? '已标记疑难' : '标记疑难'}
                </button>
                <button
                  onClick={() => onToggleBookmark(currentQ.id)}
                  className={`inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                    bookmarks.includes(currentQ.id)
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-[#FAF8F5] text-[#78716C] hover:bg-[#EFEAE2]'
                  }`}
                >
                  <Bookmark
                    className={`h-3.5 w-3.5 ${bookmarks.includes(currentQ.id) ? 'fill-amber-500 text-amber-600' : ''}`}
                  />
                  {bookmarks.includes(currentQ.id) ? '已收藏' : '收藏'}
                </button>
              </div>
            </div>

            {/* 题干 */}
            <div className="mt-5 text-base font-semibold leading-relaxed text-[#1F2329] sm:text-lg">
              {currentQ.stem}
            </div>

            {/* 选项列表 */}
            <div className="mt-6 space-y-3">
              {currentQ.options.map((opt) => {
                const selected = userAns.includes(opt.key);
                const isCorrectOpt = currentQ.answer.includes(opt.key);

                let btnStyle = 'border-[#E5DDD2] bg-[#FFFDFB] hover:border-[#1E3A5F] hover:bg-[#F8FAFC]';
                let badgeStyle = 'border-[#D6CCC2] bg-white text-[#57534E]';

                if (showSolution) {
                  if (isCorrectOpt) {
                    btnStyle = 'border-emerald-400 bg-emerald-50/80 text-emerald-950';
                    badgeStyle = 'border-emerald-600 bg-emerald-600 text-white';
                  } else if (selected && !isCorrectOpt) {
                    btnStyle = 'border-red-400 bg-red-50/80 text-red-950';
                    badgeStyle = 'border-[#B91C1C] bg-[#B91C1C] text-white';
                  }
                } else if (selected) {
                  btnStyle = 'border-[#1E3A5F] bg-[#1E3A5F]/5 text-[#1E3A5F]';
                  badgeStyle = 'border-[#1E3A5F] bg-[#1E3A5F] text-white';
                }

                return (
                  <button
                    key={opt.key}
                    onClick={() => handleSelectOption(currentQ, opt.key)}
                    className={`flex w-full cursor-pointer items-start gap-3.5 rounded-xl border p-4 text-left transition ${btnStyle}`}
                  >
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${badgeStyle}`}
                    >
                      {opt.key === 'T' ? '√' : opt.key === 'F' ? '×' : opt.key}
                    </span>
                    <span className="text-sm leading-relaxed sm:text-base">{opt.text}</span>
                  </button>
                );
              })}
            </div>

            {/* 背题模式下的多选确认按钮 */}
            {mode === 'practice' && currentQ.type === 'multi' && !showSolution && (
              <div className="mt-4 flex justify-end">
                <button
                  onClick={() => handleConfirmPracticeMulti(currentQ)}
                  disabled={userAns.length === 0}
                  className="cursor-pointer rounded-xl bg-[#1E3A5F] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#152B47] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  确认本题多选答案
                </button>
              </div>
            )}

            {/* 答案与解析区 */}
            {showSolution && (
              <div
                className={`mt-6 rounded-xl border p-4 text-sm leading-relaxed ${
                  isAnswerCorrect(currentQ, userAns)
                    ? 'border-emerald-200 bg-emerald-50/60'
                    : 'border-red-200 bg-red-50/60'
                }`}
              >
                <div className="flex flex-wrap items-center gap-3 font-semibold">
                  {isAnswerCorrect(currentQ, userAns) ? (
                    <span className="inline-flex items-center gap-1 text-emerald-700">
                      <CheckCircle2 className="h-4 w-4" /> 回答正确
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[#B91C1C]">
                      <XCircle className="h-4 w-4" /> 回答错误
                    </span>
                  )}
                  <span className="text-[#1F2329]">
                    标准答案：{formatAnsDisplay(currentQ, currentQ.answer)}
                  </span>
                  {!isAnswerCorrect(currentQ, userAns) && (
                    <span className="text-xs text-[#78716C]">
                      你的作答：{userAns.length ? formatAnsDisplay(currentQ, userAns) : '未作答'}
                    </span>
                  )}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#44403C] sm:text-sm">
                  <strong>解析：</strong>
                  {currentQ.explanation}
                </p>
                {currentQ.knowledgeIds.length > 0 && (
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="text-xs text-[#78716C]">关联考点：</span>
                    {currentQ.knowledgeIds.map((kpId) => (
                      <button
                        key={kpId}
                        onClick={() => onJumpToKnowledge(kpId)}
                        className="cursor-pointer rounded-md bg-white px-2.5 py-1 text-xs font-semibold text-[#1E3A5F] shadow-2xs ring-1 ring-[#1E3A5F]/20 hover:bg-[#1E3A5F] hover:text-white"
                      >
                        考点 {kpId} 原文精讲 →
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 桌面端卡片内切题栏（手机端已升级为固定吸底操控条） */}
            <div className="mt-7 hidden items-center justify-between border-t border-[#F2ECE3] pt-4 lg:flex">
              <button
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                disabled={currentIdx === 0}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#D6CCC2] bg-white px-4 py-2 text-xs font-semibold text-[#44403C] transition hover:bg-[#FAF8F5] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" /> 上一题
              </button>

              <span className="font-mono text-xs text-[#78716C]">
                {currentIdx + 1} / {paper.questions.length}
              </span>

              <button
                onClick={() => setCurrentIdx((i) => Math.min(paper.questions.length - 1, i + 1))}
                disabled={currentIdx === paper.questions.length - 1}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#1E3A5F] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#152B47] disabled:cursor-not-allowed disabled:opacity-40"
              >
                下一题 <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* 右侧桌面端常驻仿真答题卡 */}
        <aside className="hidden lg:col-span-4 lg:block">
          <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-2xl border border-[#E7DFD3] bg-white p-5 shadow-xs">
            <h3 className="mb-3 flex items-center justify-between text-sm font-bold text-[#1F2329]">
              <span>仿真机读答题卡</span>
              <span className="text-[11px] font-normal text-[#78716C]">黄点=疑难标记</span>
            </h3>
            {AnswerSheet}
          </div>
        </aside>
      </div>

      {/* 手机/平板固定吸底切题操控条（展开长解析后单手依然原地秒切下一题） */}
      <div className="pb-safe fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-2 border-t border-[#E7DFD3] bg-[#FFFDF9]/95 px-3.5 pt-2.5 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] backdrop-blur-md lg:hidden">
        <button
          onClick={() => {
            setCurrentIdx((i) => Math.max(0, i - 1));
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          disabled={currentIdx === 0}
          className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#D6CCC2] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#44403C] transition active:bg-[#FAF8F5] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" /> 上一题
        </button>

        <button
          onClick={() => setShowMobileSheet(true)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#F5F0E8] px-3.5 py-2.5 font-mono text-xs font-bold text-[#1E3A5F]"
        >
          <LayoutGrid className="h-3.5 w-3.5" />
          {currentIdx + 1} / {paper.questions.length}
        </button>

        {mode === 'practice' && currentQ.type === 'multi' && !showSolution ? (
          <button
            onClick={() => handleConfirmPracticeMulti(currentQ)}
            disabled={userAns.length === 0}
            className="inline-flex cursor-pointer items-center gap-1 rounded-xl bg-[#B91C1C] px-4 py-2.5 text-xs font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-40"
          >
            确认多选
          </button>
        ) : (
          <button
            onClick={() => {
              setCurrentIdx((i) => Math.min(paper.questions.length - 1, i + 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            disabled={currentIdx === paper.questions.length - 1}
            className="inline-flex cursor-pointer items-center gap-1 rounded-xl bg-[#1E3A5F] px-4 py-2.5 text-xs font-semibold text-white transition active:bg-[#152B47] disabled:cursor-not-allowed disabled:opacity-40"
          >
            下一题 <ChevronRight className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* 移动端折叠答题卡抽屉 */}
      {showMobileSheet && (
        <div className="fixed inset-0 z-50 flex items-end bg-black/40 lg:hidden">
          <div className="max-h-[75vh] w-full overflow-y-auto rounded-t-2xl bg-white p-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#1F2329]">仿真机读答题卡</h3>
              <button
                onClick={() => setShowMobileSheet(false)}
                className="cursor-pointer rounded-lg bg-[#F5F0E8] px-3 py-1 text-xs font-semibold text-[#44403C]"
              >
                关闭
              </button>
            </div>
            {AnswerSheet}
          </div>
        </div>
      )}

      {/* 交卷防漏题确认弹窗 */}
      {confirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-6 w-6 shrink-0 text-[#B91C1C]" />
              <div>
                <h3 className="text-base font-bold text-[#1F2329]">确认现在交卷吗？</h3>
                <p className="mt-1.5 text-sm text-[#57534E]">
                  {unansweredCount > 0 ? (
                    <>
                      你还有 <strong className="text-[#B91C1C]">{unansweredCount}</strong> 道题尚未作答（模拟考场防漏涂提醒），确定直接交卷判分吗？
                    </>
                  ) : (
                    '全部题目已填涂完成，交卷后将按真题标准（单选1分、多选全对2分、判断1分）即时核算总分。'
                  )}
                </p>
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-2.5">
              <button
                onClick={() => setConfirmModal(false)}
                className="cursor-pointer rounded-xl border border-[#D6CCC2] px-4 py-2 text-xs font-semibold text-[#44403C] hover:bg-[#FAF8F5]"
              >
                回去检查
              </button>
              <button
                onClick={doSubmit}
                className="cursor-pointer rounded-xl bg-[#B91C1C] px-5 py-2 text-xs font-semibold text-white hover:bg-[#991B1B]"
              >
                确认交卷
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
