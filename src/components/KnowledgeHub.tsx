import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  Flame,
  Info,
  Layers,
  Mic,
  Search,
  Sparkles,
} from 'lucide-react';
import { ALL_QUESTIONS } from '../data';
import {
  CHAPTERS,
  COMPARISON_MATRICES,
  KNOWLEDGE_POINTS,
  QUALIFIER_TABLES,
} from '../data/knowledgeBase';
import { KnowledgePoint } from '../types/exam';
import { HighlightClozeText, HighlightTipText } from './HighlightText';
import { TeacherSubTab } from './TeacherFocus';

export type KnowledgeTab = 'chapters' | 'qualifiers' | 'compare';

interface KnowledgeHubProps {
  initialTab?: KnowledgeTab;
  focusKnowledgeId?: number | null;
  masteredIds: number[];
  onToggleMastered: (kpId: number) => void;
  onGoTeacher: (subTab?: TeacherSubTab) => void;
}

export const KnowledgeHub: React.FC<KnowledgeHubProps> = ({
  initialTab = 'chapters',
  focusKnowledgeId,
  masteredIds,
  onToggleMastered,
  onGoTeacher,
}) => {
  const [tab, setTab] = useState<KnowledgeTab>(initialTab);
  const [selectedChapter, setSelectedChapter] = useState<string>('all');
  const [onlyAudio, setOnlyAudio] = useState(false);
  const [query, setQuery] = useState('');
  const [clozeMode, setClozeMode] = useState(false);
  const [revealedKpIds, setRevealedKpIds] = useState<Record<number, boolean>>({});
  const [maskAnswers, setMaskAnswers] = useState(false);
  const [revealedRows, setRevealedRows] = useState<Record<string, boolean>>({});
  const [expandedKpIds, setExpandedKpIds] = useState<Record<number, boolean>>({});

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    setRevealedKpIds({});
  }, [clozeMode]);

  useEffect(() => {
    if (focusKnowledgeId) {
      setTab('chapters');
      setSelectedChapter('all');
      setOnlyAudio(false);
      setQuery('');
      window.setTimeout(() => {
        const el = document.getElementById(`kp-card-${focusKnowledgeId}`);
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    }
  }, [focusKnowledgeId]);

  const audioKpCount = useMemo(
    () => KNOWLEDGE_POINTS.filter((kp) => kp.audioHighlight).length,
    []
  );

  const filteredKps = useMemo(() => {
    const q = query.trim().toLowerCase();
    return KNOWLEDGE_POINTS.filter((kp) => {
      if (onlyAudio && !kp.audioHighlight) return false;
      if (selectedChapter !== 'all' && kp.chapterId !== selectedChapter) return false;
      if (!q) return true;
      return (
        kp.title.toLowerCase().includes(q) ||
        kp.coreText.toLowerCase().includes(q) ||
        kp.keywords.some((k) => k.toLowerCase().includes(q)) ||
        kp.pitfalls.some((p) => p.toLowerCase().includes(q)) ||
        kp.textbookPages.toLowerCase().includes(q)
      );
    });
  }, [selectedChapter, onlyAudio, query]);

  const relatedQuestionsMap = useMemo(() => {
    const m: Record<number, typeof ALL_QUESTIONS> = {};
    for (const q of ALL_QUESTIONS) {
      for (const kpId of q.knowledgeIds) {
        if (!m[kpId]) m[kpId] = [];
        m[kpId].push(q);
      }
    }
    return m;
  }, []);

  const renderKpCard = (kp: KnowledgePoint) => {
    const chapter = CHAPTERS.find((c) => c.id === kp.chapterId);
    const mastered = masteredIds.includes(kp.id);
    const relQs = relatedQuestionsMap[kp.id] ?? [];
    const showRelQs = Boolean(expandedKpIds[kp.id]);
    const isFocused = focusKnowledgeId === kp.id;

    return (
      <article
        id={`kp-card-${kp.id}`}
        key={kp.id}
        className={`rounded-2xl border bg-white p-5 shadow-xs transition ${
          isFocused
            ? 'border-[#B91C1C] ring-2 ring-[#B91C1C]/20'
            : mastered
            ? 'border-emerald-200'
            : kp.audioHighlight
            ? 'border-[#E6C7C2]'
            : 'border-[#E7DFD3]'
        }`}
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-md bg-[#1E3A5F] px-2 py-0.5 font-mono font-bold text-white">
                考点 {kp.id}
              </span>
              <span className="rounded-md bg-[#F5F0E8] px-2 py-0.5 font-medium text-[#57534E]">
                {chapter?.code}
              </span>
              {kp.audioHighlight && (
                <span className="inline-flex items-center gap-1 rounded-md bg-[#B91C1C]/10 px-2 py-0.5 font-semibold text-[#991B1B]">
                  <Mic className="h-3 w-3" />
                  {kp.audioTag || '录音必考'}
                </span>
              )}
              <span className="text-[#78716C]">{kp.textbookPages}</span>
            </div>
            <h3 className="text-base font-bold text-[#1F2329]">{kp.title}</h3>
          </div>

          <button
            onClick={() => onToggleMastered(kp.id)}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
              mastered
                ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
                : 'bg-[#FAF8F5] text-[#57534E] hover:bg-emerald-50 hover:text-emerald-700'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            {mastered ? '已掌握' : '标记掌握'}
          </button>
        </div>

        {/* 核心原文（默认红笔荧光标重点，支持一键挖空模式） */}
        <div className="mt-3 rounded-xl bg-[#FAF8F5] p-3.5 text-[15px] leading-7 text-[#292524] sm:p-4 sm:text-sm">
          <HighlightClozeText
            text={kp.coreText}
            keywords={kp.keywords}
            clozeMode={clozeMode}
            forceReveal={Boolean(revealedKpIds[kp.id])}
          />
        </div>

        {/* 关键词标签（挖空模式下转为单卡一键揭晓条） */}
        {clozeMode ? (
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-dashed border-[#DFB4AD] bg-[#FFF8F6] px-3 py-2 text-xs">
            <span className="text-[#7F1D1D]">
              轻点上方虚线遮罩逐词揭晓（共 {kp.keywords.length} 处重点）
            </span>
            <button
              onClick={() =>
                setRevealedKpIds((prev) => ({ ...prev, [kp.id]: !prev[kp.id] }))
              }
              className={`inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1 font-semibold transition ${
                revealedKpIds[kp.id]
                  ? 'bg-[#1F2329] text-white'
                  : 'bg-[#B91C1C] text-white hover:bg-[#991B1B]'
              }`}
            >
              {revealedKpIds[kp.id] ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              {revealedKpIds[kp.id] ? '重新遮盖本卡' : '揭晓本卡全部'}
            </button>
          </div>
        ) : (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {kp.keywords.map((kw) => (
              <span
                key={kw}
                className="rounded-md border border-[#F5C2C2] bg-[#FEF2F2] px-2 py-0.5 text-xs font-bold leading-relaxed text-[#991B1B]"
              >
                {kw}
              </span>
            ))}
          </div>
        )}

        {/* 易错陷阱 */}
        {kp.pitfalls.length > 0 && (
          <div className="mt-3 space-y-1.5 rounded-xl border border-amber-200/80 bg-amber-50/60 p-3 text-xs leading-relaxed text-amber-950">
            <div className="flex items-center gap-1.5 font-semibold text-amber-800">
              <AlertTriangle className="h-3.5 w-3.5" />
              高频命题陷阱与易错点
            </div>
            <ul className="list-disc space-y-1 pl-4">
              {kp.pitfalls.map((p, idx) => (
                <li key={idx}>
                  <HighlightTipText text={p} />
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* 勘误提示 */}
        {kp.correctionNote && (
          <div className="mt-2.5 flex items-start gap-2 rounded-xl bg-blue-50/70 p-3 text-xs text-blue-900">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600" />
            <span>{kp.correctionNote}</span>
          </div>
        )}

        {/* 关联真题速览 */}
        {relQs.length > 0 && (
          <div className="mt-3 border-t border-[#F2ECE3] pt-3">
            <button
              type="button"
              onClick={() =>
                setExpandedKpIds((prev) => ({ ...prev, [kp.id]: !prev[kp.id] }))
              }
              className="cursor-pointer text-xs font-semibold text-[#1E3A5F] hover:underline"
            >
              {showRelQs ? '收起关联真题 ▲' : `查看该考点对应真题/模拟题（${relQs.length} 题）▼`}
            </button>
            {showRelQs && (
              <div className="mt-3 space-y-3">
                {relQs.map((q) => (
                  <div key={q.id} className="rounded-xl border border-[#EFEAE2] bg-[#FFFDFB] p-3.5 text-xs">
                    <div className="flex flex-wrap items-center gap-1.5 font-semibold leading-relaxed text-[#1F2329]">
                      <span className="rounded bg-[#1E3A5F]/10 px-1.5 py-0.5 text-[11px] font-bold text-[#1E3A5F]">
                        {q.type === 'single' ? '单选' : q.type === 'multi' ? '多选' : '判断'}
                      </span>
                      <span>{q.stem}</span>
                    </div>

                    {q.type !== 'judge' && (
                      <div className="mt-2.5 grid gap-1.5 sm:grid-cols-2">
                        {q.options.map((opt) => {
                          const isAns = q.answer.includes(opt.key);
                          return (
                            <div
                              key={opt.key}
                              className={`rounded-lg border px-2.5 py-1.5 leading-relaxed ${
                                isAns
                                  ? 'border-emerald-300 bg-emerald-50 font-semibold text-emerald-900'
                                  : 'border-[#EFEAE2] bg-[#FAF8F5] text-[#57534E]'
                              }`}
                            >
                              <span className="mr-1 font-bold">{opt.key}.</span>
                              {opt.text}
                            </div>
                          );
                        })}
                      </div>
                    )}

                    <div className="mt-2.5 flex flex-wrap items-center gap-2 border-t border-[#F5F0E8] pt-2">
                      <span className="font-bold text-emerald-700">
                        正确答案：
                        {q.type === 'judge'
                          ? q.answer[0] === 'T'
                            ? '正确（√ · 涂A）'
                            : '错误（× · 涂B）'
                          : q.answer.join('')}
                      </span>
                      <span className="rounded bg-[#F5F0E8] px-1.5 py-0.5 text-[11px] text-[#78716C]">
                        {q.sourceLabel}
                      </span>
                    </div>
                    <p className="mt-1 leading-relaxed text-[#57534E]">
                      <strong>解析：</strong>
                      {q.explanation}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </article>
    );
  };

  return (
    <div className="space-y-5">
      {/* 直达「老师重点」独立栏目提示条 */}
      <button
        onClick={() => onGoTeacher('pages')}
        className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border border-[#DFB4AD] bg-gradient-to-r from-[#FFF8F6] to-[#FEF2F2] px-5 py-3.5 text-left transition hover:border-[#B91C1C]/60"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#B91C1C] text-white">
            <Mic className="h-4 w-4" />
          </div>
          <div>
            <div className="text-sm font-bold text-[#991B1B]">
              想专攻老师 92 分钟原声划的重点（P1→P261/264 逐页勾画 + PDF 补全原句 + 三大押题清单）？
            </div>
            <div className="text-xs text-[#7F1D1D]/80">
              已单独拆分为独立一栏「老师重点」，支持逐页打卡背诵与一键挖空自测
            </div>
          </div>
        </div>
        <ArrowRight className="h-4 w-4 shrink-0 text-[#B91C1C]" />
      </button>

      {/* 顶部模式切换与搜索栏 */}
      <div className="flex flex-col gap-4 rounded-2xl border border-[#E7DFD3] bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setTab('chapters')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                tab === 'chapters'
                  ? 'bg-[#1E3A5F] text-white'
                  : 'bg-[#FAF8F5] text-[#57534E] hover:bg-[#EFEAE2]'
              }`}
            >
              <BookOpen className="h-4 w-4" />
              {KNOWLEDGE_POINTS.length} 个全书核心考点
            </button>
            <button
              onClick={() => setTab('qualifiers')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                tab === 'qualifiers'
                  ? 'bg-[#B91C1C] text-white'
                  : 'bg-[#FAF8F5] text-[#57534E] hover:bg-[#EFEAE2]'
              }`}
            >
              <Flame className="h-4 w-4" />
              限定词一对一速记表
            </button>
            <button
              onClick={() => setTab('compare')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                tab === 'compare'
                  ? 'bg-[#1F2329] text-white'
                  : 'bg-[#FAF8F5] text-[#57534E] hover:bg-[#EFEAE2]'
              }`}
            >
              <Layers className="h-4 w-4" />
              易混淆对比矩阵
            </button>
          </div>

          {tab === 'chapters' && (
            <button
              onClick={() => setClozeMode((v) => !v)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                clozeMode
                  ? 'bg-[#B91C1C] text-white shadow-xs'
                  : 'border border-[#B91C1C]/30 bg-[#FEF2F2] text-[#991B1B] hover:bg-[#FEE2E2]'
              }`}
            >
              {clozeMode ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              {clozeMode ? '已开启挖空背诵（点击遮罩显答案）' : '开启一键挖空背诵模式'}
            </button>
          )}

          {tab === 'qualifiers' && (
            <button
              onClick={() => {
                setMaskAnswers((v) => !v);
                setRevealedRows({});
              }}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                maskAnswers
                  ? 'bg-[#B91C1C] text-white'
                  : 'border border-[#B91C1C]/30 bg-[#FEF2F2] text-[#991B1B]'
              }`}
            >
              {maskAnswers ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              {maskAnswers ? '已遮盖答案（点击行揭晓）' : '遮盖右侧答案自测'}
            </button>
          )}
        </div>

        {/* 章节筛选 + 搜索 */}
        {tab === 'chapters' && (
          <div className="space-y-3 border-t border-[#F2ECE3] pt-3">
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#78716C]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="全局搜索考点、书名、会议、页码（例如：三湾、遵义、七届四中、五四宪法、P104、两论…）"
                  className="w-full rounded-xl border border-[#E5DDD2] bg-[#FAF8F5] py-2.5 pl-10 pr-4 text-sm text-[#1F2329] outline-none transition focus:border-[#1E3A5F] focus:bg-white"
                />
              </div>
              <button
                onClick={() => setOnlyAudio((v) => !v)}
                className={`inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                  onlyAudio
                    ? 'bg-[#B91C1C] text-white shadow-xs'
                    : 'border border-[#E6C7C2] bg-[#FFF8F6] text-[#991B1B] hover:bg-[#FEE2E2]'
                }`}
              >
                <Mic className="h-3.5 w-3.5" />
                {onlyAudio ? `已筛选：录音划重点（${audioKpCount}）` : `只看录音划重点（${audioKpCount}）`}
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setSelectedChapter('all')}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  selectedChapter === 'all'
                    ? 'bg-[#1E3A5F] text-white'
                    : 'bg-[#F5F0E8] text-[#57534E] hover:bg-[#E7DFD3]'
                }`}
              >
                全部章节（{KNOWLEDGE_POINTS.length}）
              </button>
              {CHAPTERS.map((ch) => (
                <button
                  key={ch.id}
                  onClick={() => setSelectedChapter(ch.id)}
                  className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    selectedChapter === ch.id
                      ? 'bg-[#1E3A5F] text-white'
                      : 'bg-[#F5F0E8] text-[#57534E] hover:bg-[#E7DFD3]'
                  }`}
                >
                  {ch.shortTitle}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 内容区 1：42 核心考点 */}
      {tab === 'chapters' && (
        <div className="space-y-4">
          {filteredKps.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#D6CCC2] bg-white p-10 text-center text-sm text-[#78716C]">
              未找到匹配“{query}”的考点，请尝试更简短的关键词。
            </div>
          ) : (
            filteredKps.map(renderKpCard)
          )}
        </div>
      )}

      {/* 内容区 2：限定词速记表 */}
      {tab === 'qualifiers' && (
        <div className="space-y-5">
          {QUALIFIER_TABLES.map((tbl) => (
            <section
              key={tbl.id}
              className="overflow-hidden rounded-2xl border border-[#E7DFD3] bg-white shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFEAE2] bg-[#FAF8F5] px-5 py-4">
                <div>
                  <h3 className="text-base font-bold text-[#1F2329]">{tbl.title}</h3>
                  <p className="mt-0.5 text-xs text-[#78716C]">{tbl.subtitle}</p>
                </div>
                {tbl.mnemonic && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B91C1C] px-3.5 py-1 text-xs font-bold text-white shadow-xs">
                    <Sparkles className="h-3.5 w-3.5" />
                    {tbl.mnemonic}
                  </span>
                )}
              </div>
              {/* 手机端竖向卡片速记 */}
              <div className="divide-y divide-[#F2ECE3] md:hidden">
                {tbl.rows.map((row, idx) => {
                  const rowKey = `${tbl.id}-${idx}`;
                  const isMasked = maskAnswers && !revealedRows[rowKey];
                  return (
                    <div
                      key={rowKey}
                      onClick={() =>
                        maskAnswers &&
                        setRevealedRows((p) => ({ ...p, [rowKey]: !p[rowKey] }))
                      }
                      className={`space-y-1.5 p-4 ${maskAnswers ? 'cursor-pointer active:bg-[#FAF8F5]' : ''}`}
                    >
                      <div className="text-xs font-semibold text-[#57534E]">{row.cue}</div>
                      <div className="text-sm leading-relaxed">
                        {isMasked ? (
                          <span className="inline-flex items-center gap-1 rounded-lg border border-dashed border-[#B91C1C]/40 bg-[#EFE5D8] px-3 py-1 text-xs font-semibold text-[#7F1D1D] select-none">
                            <Eye className="h-3.5 w-3.5" /> 点击揭晓答案
                          </span>
                        ) : (
                          <span className="font-bold text-[#991B1B]">{row.answer}</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* 桌面端 2 列表格 */}
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#EFEAE2] bg-[#FFFDFB] text-xs text-[#78716C]">
                      <th className="w-1/2 px-5 py-3 font-semibold">{tbl.columns[0]}</th>
                      <th className="w-1/2 px-5 py-3 font-semibold">{tbl.columns[1]}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F5F0E8]">
                    {tbl.rows.map((row, idx) => {
                      const rowKey = `${tbl.id}-${idx}`;
                      const isMasked = maskAnswers && !revealedRows[rowKey];
                      return (
                        <tr
                          key={rowKey}
                          onClick={() =>
                            maskAnswers &&
                            setRevealedRows((p) => ({ ...p, [rowKey]: !p[rowKey] }))
                          }
                          className={maskAnswers ? 'cursor-pointer hover:bg-[#FAF8F5]' : ''}
                        >
                          <td className="px-5 py-3 font-medium text-[#1F2329]">{row.cue}</td>
                          <td className="px-5 py-3">
                            {isMasked ? (
                              <span className="inline-block rounded bg-[#E7E0D5] px-3 py-0.5 text-xs text-[#78716C] select-none">
                                点击揭晓答案
                              </span>
                            ) : (
                              <span className="font-semibold text-[#991B1B]">{row.answer}</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          ))}
        </div>
      )}

      {/* 内容区 3：易混淆对比矩阵 */}
      {tab === 'compare' && (
        <div className="space-y-5">
          {COMPARISON_MATRICES.map((m) => (
            <section
              key={m.id}
              className="overflow-hidden rounded-2xl border border-[#E7DFD3] bg-white shadow-xs"
            >
              <div className="border-b border-[#EFEAE2] bg-[#FAF8F5] px-5 py-4">
                <h3 className="text-base font-bold text-[#1F2329]">{m.title}</h3>
                <p className="mt-0.5 text-xs text-[#78716C]">{m.subtitle}</p>
              </div>
              {/* 手机端竖向卡片对比（彻底告别 4 列窄表挤压） */}
              <div className="divide-y divide-[#F2ECE3] md:hidden">
                {m.rows.map((row, idx) => (
                  <div key={idx} className="space-y-2 p-4">
                    <div className="text-sm font-extrabold text-[#1E3A5F]">{row[0]}</div>
                    <div className="space-y-1.5">
                      {row.slice(1).map((cell, cIdx) => (
                        <div
                          key={cIdx}
                          className="rounded-lg bg-[#FAF8F5] px-3 py-2 text-xs leading-relaxed text-[#292524]"
                        >
                          <span className="mr-1.5 font-bold text-[#78716C]">
                            {m.headers[cIdx + 1]}：
                          </span>
                          <span>{cell}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* 桌面端对比表格 */}
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#EFEAE2] bg-[#FFFDFB] text-xs text-[#78716C]">
                      {m.headers.map((h) => (
                        <th key={h} className="px-5 py-3 font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F5F0E8]">
                    {m.rows.map((row, idx) => (
                      <tr key={idx}>
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-5 py-3 ${
                              cIdx === 0 ? 'font-semibold text-[#1E3A5F]' : 'text-[#292524]'
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {m.tip && (
                <div className="border-t border-[#EFEAE2] bg-amber-50/70 px-5 py-2.5 text-xs font-medium text-amber-900">
                  💡 {m.tip}
                </div>
              )}
            </section>
          ))}
        </div>
      )}
    </div>
  );
};
