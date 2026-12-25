import React, { useMemo, useState } from 'react';
import { Bookmark, CheckCircle2, Play, RotateCcw, Trash2 } from 'lucide-react';
import { QUESTION_MAP } from '../data';
import { CHAPTERS } from '../data/knowledgeBase';
import { ExamPaper, Question, StudyStoreState } from '../types/exam';

interface WrongBookProps {
  store: StudyStoreState;
  onStartWrongPractice: (paper: ExamPaper) => void;
  onToggleMastered: (qid: string) => void;
  onRemoveWrong: (qid: string) => void;
  onToggleBookmark: (qid: string) => void;
  onJumpToKnowledge: (kpId: number) => void;
}

export const WrongBook: React.FC<WrongBookProps> = ({
  store,
  onStartWrongPractice,
  onToggleMastered,
  onRemoveWrong,
  onToggleBookmark,
  onJumpToKnowledge,
}) => {
  const [tab, setTab] = useState<'wrong' | 'bookmark'>('wrong');
  const [filterType, setFilterType] = useState<'all' | 'single' | 'multi' | 'judge'>('all');
  const [showMastered, setShowMastered] = useState(false);

  const wrongItems = useMemo(() => {
    return Object.values(store.wrongBook)
      .filter((r) => (showMastered ? true : !r.mastered))
      .map((r) => ({ record: r, question: QUESTION_MAP[r.questionId] }))
      .filter((x): x is { record: typeof x.record; question: Question } => Boolean(x.question))
      .filter((x) => (filterType === 'all' ? true : x.question.type === filterType))
      .sort((a, b) => b.record.lastWrongAt - a.record.lastWrongAt);
  }, [store.wrongBook, showMastered, filterType]);

  const bookmarkItems = useMemo(() => {
    return store.bookmarks
      .map((id) => QUESTION_MAP[id])
      .filter((q): q is Question => Boolean(q))
      .filter((q) => (filterType === 'all' ? true : q.type === filterType));
  }, [store.bookmarks, filterType]);

  const handleLaunchDrill = (qs: Question[], title: string) => {
    if (qs.length === 0) return;
    const paper: ExamPaper = {
      id: `drill-${Date.now()}`,
      title,
      subtitle: `共 ${qs.length} 题 · 即时解析专项攻克`,
      description: '针对错题或收藏题的专项强化训练。',
      badge: '专项重练',
      durationMinutes: Math.max(15, qs.length),
      questions: qs.map((q, idx) => ({ ...q, number: idx + 1 })),
    };
    onStartWrongPractice(paper);
  };

  const chapterName = (chId: string) => CHAPTERS.find((c) => c.id === chId)?.code ?? chId;
  const typeLabel = (t: Question['type']) => (t === 'single' ? '单选' : t === 'multi' ? '多选' : '判断');
  const formatAns = (q: Question, ans: string[]) =>
    q.type === 'judge' ? (ans[0] === 'T' ? '正确（√）' : '错误（×）') : ans.join('');

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4 rounded-2xl border border-[#E7DFD3] bg-white p-5 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setTab('wrong')}
            className={`cursor-pointer rounded-xl px-4 py-2 text-sm font-semibold transition ${
              tab === 'wrong'
                ? 'bg-[#B91C1C] text-white'
                : 'bg-[#FAF8F5] text-[#57534E] hover:bg-[#EFEAE2]'
            }`}
          >
            错题本（{Object.values(store.wrongBook).filter((w) => !w.mastered).length}）
          </button>
          <button
            onClick={() => setTab('bookmark')}
            className={`cursor-pointer rounded-xl px-4 py-2 text-sm font-semibold transition ${
              tab === 'bookmark'
                ? 'bg-[#1E3A5F] text-white'
                : 'bg-[#FAF8F5] text-[#57534E] hover:bg-[#EFEAE2]'
            }`}
          >
            收藏夹（{store.bookmarks.length}）
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(['all', 'single', 'multi', 'judge'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setFilterType(t)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                filterType === t
                  ? 'bg-[#1F2329] text-white'
                  : 'bg-[#F5F0E8] text-[#57534E] hover:bg-[#E7DFD3]'
              }`}
            >
              {t === 'all' ? '全部题型' : t === 'single' ? '单选题' : t === 'multi' ? '多选题' : '判断题'}
            </button>
          ))}
          {tab === 'wrong' && (
            <label className="ml-2 flex cursor-pointer items-center gap-1.5 text-xs text-[#57534E]">
              <input
                type="checkbox"
                checked={showMastered}
                onChange={(e) => setShowMastered(e.target.checked)}
                className="accent-[#1E3A5F]"
              />
              显示已攻克
            </label>
          )}
        </div>
      </div>

      {/* 一键专项重练按钮 */}
      {tab === 'wrong' && wrongItems.length > 0 && (
        <div className="flex items-center justify-between rounded-xl border border-[#B91C1C]/20 bg-[#FEF2F2] px-4 py-3">
          <span className="text-sm font-medium text-[#991B1B]">
            当前筛选共有 <strong>{wrongItems.length}</strong> 道错题，建议立刻集中重刷一遍！
          </span>
          <button
            onClick={() =>
              handleLaunchDrill(
                wrongItems.map((x) => x.question),
                '错题本专项重练'
              )
            }
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#B91C1C] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#991B1B]"
          >
            <Play className="h-3.5 w-3.5" />
            开始错题重练
          </button>
        </div>
      )}

      {tab === 'bookmark' && bookmarkItems.length > 0 && (
        <div className="flex items-center justify-between rounded-xl border border-[#1E3A5F]/20 bg-[#F0F4F8] px-4 py-3">
          <span className="text-sm font-medium text-[#1E3A5F]">
            已收藏 <strong>{bookmarkItems.length}</strong> 道重点题，可一键开启专项巩固。
          </span>
          <button
            onClick={() => handleLaunchDrill(bookmarkItems, '收藏夹重点重练')}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#1E3A5F] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#152B47]"
          >
            <Play className="h-3.5 w-3.5" />
            开始收藏重练
          </button>
        </div>
      )}

      {/* 列表展示 */}
      {tab === 'wrong' ? (
        wrongItems.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#D6CCC2] bg-white p-12 text-center text-sm text-[#78716C]">
            暂无待攻克的错题，去模拟考场刷一套卷检验一下吧！
          </div>
        ) : (
          <div className="space-y-4">
            {wrongItems.map(({ record, question }) => (
              <div
                key={question.id}
                className={`rounded-2xl border bg-white p-5 shadow-xs ${
                  record.mastered ? 'border-emerald-200 opacity-75' : 'border-[#E7DFD3]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded bg-[#B91C1C]/10 px-2 py-0.5 font-semibold text-[#991B1B]">
                      {typeLabel(question.type)}
                    </span>
                    <span className="rounded bg-[#F5F0E8] px-2 py-0.5 text-[#57534E]">
                      {chapterName(question.chapterId)}
                    </span>
                    <span className="text-[#78716C]">{question.sourceLabel}</span>
                    <span className="font-semibold text-[#B91C1C]">错 {record.wrongCount} 次</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onToggleMastered(question.id)}
                      className={`inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                        record.mastered
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-[#F5F0E8] text-[#44403C] hover:bg-emerald-50 hover:text-emerald-700'
                      }`}
                    >
                      {record.mastered ? (
                        <>
                          <RotateCcw className="h-3.5 w-3.5" /> 取消已攻克
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" /> 标记已攻克
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => onRemoveWrong(question.id)}
                      className="cursor-pointer rounded-lg p-1.5 text-[#78716C] hover:bg-red-50 hover:text-[#B91C1C]"
                      title="移出错题本"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <p className="mt-3 text-sm font-semibold leading-relaxed text-[#1F2329]">
                  {question.stem}
                </p>

                {question.type !== 'judge' && (
                  <div className="mt-3 grid gap-1.5 sm:grid-cols-2">
                    {question.options.map((opt) => {
                      const isCorrect = question.answer.includes(opt.key);
                      const wasWrong = record.lastWrongAnswer.includes(opt.key) && !isCorrect;
                      return (
                        <div
                          key={opt.key}
                          className={`rounded-lg border px-3 py-2 text-xs ${
                            isCorrect
                              ? 'border-emerald-300 bg-emerald-50 font-medium text-emerald-900'
                              : wasWrong
                              ? 'border-red-300 bg-red-50 text-red-900'
                              : 'border-[#EFEAE2] bg-[#FAF8F5] text-[#57534E]'
                          }`}
                        >
                          <span className="mr-1.5 font-bold">{opt.key}.</span>
                          {opt.text}
                        </div>
                      );
                    })}
                  </div>
                )}

                <div className="mt-3 rounded-xl bg-[#FAF8F5] p-3 text-xs leading-relaxed text-[#44403C]">
                  <div className="mb-1 flex flex-wrap items-center gap-3">
                    <span className="font-semibold text-emerald-700">
                      正确答案：{formatAns(question, question.answer)}
                    </span>
                    <span className="font-semibold text-[#B91C1C]">
                      上次错选：{record.lastWrongAnswer.length ? formatAns(question, record.lastWrongAnswer) : '未作答'}
                    </span>
                  </div>
                  <p>{question.explanation}</p>
                  {question.knowledgeIds.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {question.knowledgeIds.map((kpId) => (
                        <button
                          key={kpId}
                          onClick={() => onJumpToKnowledge(kpId)}
                          className="cursor-pointer rounded bg-[#1E3A5F]/10 px-2 py-0.5 text-[11px] font-medium text-[#1E3A5F] hover:bg-[#1E3A5F]/20"
                        >
                          查看考点 {kpId} →
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )
      ) : bookmarkItems.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#D6CCC2] bg-white p-12 text-center text-sm text-[#78716C]">
          还没有收藏题目，在刷题时点击右上角书签即可收藏重点难题。
        </div>
      ) : (
        <div className="space-y-4">
          {bookmarkItems.map((question) => (
            <div key={question.id} className="rounded-2xl border border-[#E7DFD3] bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs">
                  <span className="rounded bg-[#1E3A5F]/10 px-2 py-0.5 font-semibold text-[#1E3A5F]">
                    {typeLabel(question.type)}
                  </span>
                  <span className="text-[#78716C]">{question.sourceLabel}</span>
                </div>
                <button
                  onClick={() => onToggleBookmark(question.id)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-800 hover:bg-amber-100"
                >
                  <Bookmark className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                  取消收藏
                </button>
              </div>
              <p className="mt-2.5 text-sm font-semibold text-[#1F2329]">{question.stem}</p>
              <div className="mt-3 rounded-xl bg-[#FAF8F5] p-3 text-xs text-[#44403C]">
                <span className="font-semibold text-emerald-700">
                  正确答案：{formatAns(question, question.answer)}
                </span>
                <p className="mt-1">{question.explanation}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
