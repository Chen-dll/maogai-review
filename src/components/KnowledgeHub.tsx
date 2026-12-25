import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookMarked,
  BookOpen,
  Brain,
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
  AUDIO_SPRINT_DATA,
  CHAPTERS,
  COMPARISON_MATRICES,
  KNOWLEDGE_POINTS,
  QUALIFIER_TABLES,
} from '../data/knowledgeBase';
import { KnowledgePoint } from '../types/exam';

export type KnowledgeTab = 'audio' | 'chapters' | 'qualifiers' | 'compare';

interface KnowledgeHubProps {
  initialTab?: KnowledgeTab;
  focusKnowledgeId?: number | null;
  masteredIds: number[];
  onToggleMastered: (kpId: number) => void;
}

/**
 * 将正文中的核心关键词自动替换为可点击显隐的挖空块
 */
const ClozeText: React.FC<{
  text: string;
  keywords: string[];
  clozeMode: boolean;
}> = ({ text, keywords, clozeMode }) => {
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});

  useEffect(() => {
    setRevealed({});
  }, [clozeMode, text]);

  if (!clozeMode || keywords.length === 0) {
    return <span>{text}</span>;
  }

  const sorted = [...keywords].sort((a, b) => b.length - a.length);
  const escaped = sorted.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`(${escaped.join('|')})`, 'g');
  const parts = text.split(regex);
  const kwSet = new Set(keywords);

  return (
    <>
      {parts.map((part, idx) => {
        if (!kwSet.has(part)) return <React.Fragment key={idx}>{part}</React.Fragment>;
        const isShown = Boolean(revealed[idx]);
        return (
          <span
            key={idx}
            onClick={() => setRevealed((p) => ({ ...p, [idx]: !p[idx] }))}
            title={isShown ? '点击重新遮盖' : '点击揭示关键词'}
            className={isShown ? 'cloze-revealed' : 'cloze-hidden'}
          >
            {part}
          </span>
        );
      })}
    </>
  );
};

export const KnowledgeHub: React.FC<KnowledgeHubProps> = ({
  initialTab = 'chapters',
  focusKnowledgeId,
  masteredIds,
  onToggleMastered,
}) => {
  const [tab, setTab] = useState<KnowledgeTab>(initialTab);
  const [selectedChapter, setSelectedChapter] = useState<string>('all');
  const [onlyAudio, setOnlyAudio] = useState(false);
  const [query, setQuery] = useState('');
  const [clozeMode, setClozeMode] = useState(false);
  const [maskAnswers, setMaskAnswers] = useState(false);
  const [revealedRows, setRevealedRows] = useState<Record<string, boolean>>({});
  const [maskAudioSelfTest, setMaskAudioSelfTest] = useState(false);
  const [revealedAudio, setRevealedAudio] = useState<Record<string, boolean>>({});
  const [expandedQuestionsKp, setExpandedQuestionsKp] = useState<number | null>(null);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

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

  const toggleAudioReveal = (key: string) => {
    if (!maskAudioSelfTest) return;
    setRevealedAudio((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const renderKpCard = (kp: KnowledgePoint) => {
    const chapter = CHAPTERS.find((c) => c.id === kp.chapterId);
    const mastered = masteredIds.includes(kp.id);
    const relQs = relatedQuestionsMap[kp.id] ?? [];
    const showRelQs = expandedQuestionsKp === kp.id;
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

        {/* 核心原文（支持挖空模式） */}
        <div className="mt-3 rounded-xl bg-[#FAF8F5] p-4 text-sm leading-7 text-[#292524]">
          <ClozeText text={kp.coreText} keywords={kp.keywords} clozeMode={clozeMode} />
        </div>

        {/* 关键词标签 */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {kp.keywords.map((kw) => (
            <span
              key={kw}
              className="rounded-md bg-[#B91C1C]/8 px-2 py-0.5 text-xs font-medium text-[#991B1B]"
            >
              {clozeMode ? '•••' : kw}
            </span>
          ))}
        </div>

        {/* 易错陷阱 */}
        {kp.pitfalls.length > 0 && (
          <div className="mt-3 space-y-1.5 rounded-xl border border-amber-200/80 bg-amber-50/60 p-3 text-xs leading-relaxed text-amber-950">
            <div className="flex items-center gap-1.5 font-semibold text-amber-800">
              <AlertTriangle className="h-3.5 w-3.5" />
              高频命题陷阱与易错点
            </div>
            <ul className="list-disc space-y-1 pl-4">
              {kp.pitfalls.map((p, idx) => (
                <li key={idx}>{p}</li>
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
              onClick={() => setExpandedQuestionsKp(showRelQs ? null : kp.id)}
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
      {/* 顶部模式切换与搜索栏 */}
      <div className="flex flex-col gap-4 rounded-2xl border border-[#E7DFD3] bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setTab('audio')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                tab === 'audio'
                  ? 'bg-gradient-to-r from-[#B91C1C] to-[#991B1B] text-white shadow-xs'
                  : 'border border-[#B91C1C]/30 bg-[#FEF2F2] text-[#991B1B] hover:bg-[#FEE2E2]'
              }`}
            >
              <Mic className="h-4 w-4" />
              老师原声三大押题专训
            </button>
            <button
              onClick={() => setTab('chapters')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                tab === 'chapters'
                  ? 'bg-[#1E3A5F] text-white'
                  : 'bg-[#FAF8F5] text-[#57534E] hover:bg-[#EFEAE2]'
              }`}
            >
              <BookOpen className="h-4 w-4" />
              {KNOWLEDGE_POINTS.length} 个核心考点精讲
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

          {tab === 'audio' && (
            <button
              onClick={() => {
                setMaskAudioSelfTest((v) => !v);
                setRevealedAudio({});
              }}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                maskAudioSelfTest
                  ? 'bg-[#B91C1C] text-white'
                  : 'border border-[#B91C1C]/30 bg-[#FEF2F2] text-[#991B1B]'
              }`}
            >
              {maskAudioSelfTest ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              {maskAudioSelfTest ? '已开启押题自测遮罩（点击揭晓）' : '遮盖押题答案自测'}
            </button>
          )}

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
                {onlyAudio ? `已筛选：老师录音划重点（${audioKpCount}）` : `只看老师录音划重点（${audioKpCount}）`}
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

      {/* 内容区 0：老师原声三大押题专训 */}
      {tab === 'audio' && (
        <div className="space-y-6">
          {/* 顶部重磅考情与机读卡铁律 */}
          <section className="rounded-2xl border border-[#E6C7C2] bg-gradient-to-br from-[#FFF9F7] to-[#FEF2F2] p-5 shadow-xs">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#B91C1C] text-white">
                <Mic className="h-5 w-5" />
              </div>
              <div className="space-y-2">
                <h2 className="text-base font-extrabold text-[#991B1B]">
                  92 分钟老师期末划重点原声核心情报（直击真题库）
                </h2>
                <p className="text-sm font-semibold leading-relaxed text-[#7F1D1D]">
                  {AUDIO_SPRINT_DATA.weightAlert}
                </p>
                <div className="mt-2 rounded-xl border border-amber-200 bg-white/90 p-3.5 text-xs leading-relaxed text-[#44403C]">
                  <div className="mb-1.5 font-bold text-[#B91C1C]">📌 考场机读卡填涂铁律（务必看清防 0 分）：</div>
                  <ul className="list-disc space-y-1 pl-4">
                    {AUDIO_SPRINT_DATA.examRules.map((rule, i) => (
                      <li key={i}>{rule}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* 押题清单 1：12 次必考党的重大会议代码解码 */}
          <section className="overflow-hidden rounded-2xl border border-[#E7DFD3] bg-white shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFEAE2] bg-[#FAF8F5] px-5 py-4">
              <div>
                <h3 className="text-base font-bold text-[#1F2329]">
                  押题清单 1：老师口述 12 次必考党的重大会议代码全解码（+ 3 次必考革命会议）
                </h3>
                <p className="mt-0.5 text-xs text-[#78716C]">
                  老师在真题库中直接看到的题干/选项高频会议，专考“哪次会议干了什么事”防张冠李戴！
                </p>
              </div>
              <span className="rounded-full bg-[#1E3A5F] px-3 py-1 text-xs font-bold text-white">
                代码 2.1 ~ 13.4 全核实
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#EFEAE2] bg-[#FFFDFB] text-xs text-[#78716C]">
                    <th className="w-16 px-4 py-3 font-semibold">代码</th>
                    <th className="w-40 px-4 py-3 font-semibold">会议名称 / 年份</th>
                    <th className="px-4 py-3 font-semibold">核心决策与教材对应</th>
                    <th className="w-64 px-4 py-3 font-semibold">张冠李戴避坑</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F5F0E8]">
                  {[...AUDIO_SPRINT_DATA.meetings, ...AUDIO_SPRINT_DATA.extraMeetings].map((m) => {
                    const key = `m-${m.code}`;
                    const masked = maskAudioSelfTest && !revealedAudio[key];
                    return (
                      <tr
                        key={m.code}
                        onClick={() => toggleAudioReveal(key)}
                        className={maskAudioSelfTest ? 'cursor-pointer hover:bg-[#FAF8F5]' : ''}
                      >
                        <td className="px-4 py-3 font-mono font-bold text-[#B91C1C]">{m.code}</td>
                        <td className="px-4 py-3">
                          <div className="font-bold text-[#1E3A5F]">{m.name}</div>
                          <div className="text-[11px] text-[#78716C]">
                            {m.year} {m.textbookPage ? `· ${m.textbookPage}` : ''}
                          </div>
                        </td>
                        <td className="px-4 py-3 leading-relaxed text-[#292524]">
                          {masked ? (
                            <span className="inline-block rounded bg-[#E7E0D5] px-3 py-1 text-xs text-[#78716C] select-none">
                              点击揭晓该会议核心决议
                            </span>
                          ) : (
                            m.coreDecision
                          )}
                        </td>
                        <td className="px-4 py-3 text-xs leading-relaxed text-amber-900">
                          {masked ? '•••' : m.trap}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {/* 押题清单 2：6 部必考毛泽东代表著作 */}
          <section className="space-y-3">
            <div className="flex items-center gap-2">
              <BookMarked className="h-5 w-5 text-[#B91C1C]" />
              <h3 className="text-base font-bold text-[#1F2329]">
                押题清单 2：老师点名 6 部必考毛泽东著作（题干直出，只需秒判核心观点）
              </h3>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {AUDIO_SPRINT_DATA.works.map((w, idx) => {
                const key = `w-${idx}`;
                const masked = maskAudioSelfTest && !revealedAudio[key];
                return (
                  <div
                    key={w.title}
                    onClick={() => toggleAudioReveal(key)}
                    className={`rounded-2xl border border-[#E7DFD3] bg-white p-4 shadow-xs transition ${
                      maskAudioSelfTest ? 'cursor-pointer hover:border-[#B91C1C]/40' : ''
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-sm font-extrabold text-[#1E3A5F]">{w.title}</h4>
                      <span className="rounded bg-[#F5F0E8] px-2 py-0.5 text-[11px] font-medium text-[#57534E]">
                        {w.year} · {w.period}
                      </span>
                    </div>
                    <div className="mt-2.5 text-xs leading-relaxed text-[#292524]">
                      {masked ? (
                        <span className="inline-block rounded bg-[#E7E0D5] px-3 py-1 text-xs text-[#78716C] select-none">
                          点击揭晓核心观点
                        </span>
                      ) : (
                        <>
                          <p className="font-medium text-[#1F2329]">{w.corePoint}</p>
                          <p className="mt-2 rounded-lg bg-amber-50 px-2.5 py-1.5 text-amber-900">
                            ⚠️ {w.trap}
                          </p>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 押题清单 3：《实践论》《矛盾论》四大哲学原题原理 */}
          <section className="space-y-3">
            <div className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-[#1E3A5F]" />
              <h3 className="text-base font-bold text-[#1F2329]">
                押题清单 3：《实践论》《矛盾论》4 大马原哲学联动考点（含老师亲口例题！）
              </h3>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {AUDIO_SPRINT_DATA.philosophy.map((p, idx) => {
                const key = `p-${idx}`;
                const masked = maskAudioSelfTest && !revealedAudio[key];
                return (
                  <div
                    key={p.topic}
                    onClick={() => toggleAudioReveal(key)}
                    className={`rounded-2xl border border-[#DCE4EE] bg-white p-4 shadow-xs ${
                      maskAudioSelfTest ? 'cursor-pointer hover:border-[#1E3A5F]' : ''
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-[#1E3A5F] px-2 py-0.5 text-xs font-bold text-white">
                        {p.work}
                      </span>
                      <h4 className="text-sm font-extrabold text-[#1F2329]">{p.topic}</h4>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#292524]">{p.coreRule}</p>
                    <div className="mt-3 rounded-xl border border-[#E6C7C2] bg-[#FFF8F6] p-3 text-xs">
                      <div className="font-semibold text-[#991B1B]">{p.classicQuestion}</div>
                      <div className="mt-1.5 font-bold text-emerald-800">
                        {masked ? (
                          <span className="inline-block rounded bg-[#E7E0D5] px-2.5 py-0.5 text-[#78716C] select-none">
                            点击揭晓秒杀答案
                          </span>
                        ) : (
                          `✅ 秒杀答案：${p.answerKey}`
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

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
              <div className="overflow-x-auto">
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
              <div className="overflow-x-auto">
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
