import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookMarked,
  BookOpen,
  Brain,
  CheckCircle2,
  ClipboardList,
  Eye,
  EyeOff,
  Flame,
  Mic,
  Search,
  Sparkles,
  Zap,
} from 'lucide-react';
import { ALL_PAPERS, ALL_QUESTIONS } from '../data';
import { AUDIO_SPRINT_DATA, QUALIFIER_TABLES } from '../data/knowledgeBase';
import { TEACHER_PAGE_NOTES } from '../data/teacherNotes';
import { ExamPaper, TeacherPageNote } from '../types/exam';
import { HighlightClozeText, HighlightTipText } from './HighlightText';

export type TeacherSubTab = 'pages' | 'sprint' | 'traps';

interface TeacherFocusProps {
  initialSubTab?: TeacherSubTab;
  checkedNoteIds: string[];
  onToggleNoteChecked: (noteId: string) => void;
  onStartPaper: (paper: ExamPaper, mode: 'exam' | 'practice') => void;
}

export const TeacherFocus: React.FC<TeacherFocusProps> = ({
  initialSubTab = 'pages',
  checkedNoteIds,
  onToggleNoteChecked,
  onStartPaper,
}) => {
  const [subTab, setSubTab] = useState<TeacherSubTab>(initialSubTab);
  const [partFilter, setPartFilter] = useState<'all' | 'mao' | 'zhongte' | 'unchecked'>('all');
  const [query, setQuery] = useState('');
  const [clozeMode, setClozeMode] = useState(false);
  const [revealedCardIds, setRevealedCardIds] = useState<Record<string, boolean>>({});
  const [expandedNoteId, setExpandedNoteId] = useState<string | null>(null);
  const [maskSprint, setMaskSprint] = useState(false);
  const [revealedSprint, setRevealedSprint] = useState<Record<string, boolean>>({});
  const [maskTraps, setMaskTraps] = useState(false);
  const [revealedTraps, setRevealedTraps] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setSubTab(initialSubTab);
  }, [initialSubTab]);

  useEffect(() => {
    setRevealedCardIds({});
  }, [clozeMode]);

  const audioPaper = useMemo(
    () => ALL_PAPERS.find((p) => p.id === 'audio-focus') ?? ALL_PAPERS[0],
    []
  );

  const maoCount = useMemo(
    () => TEACHER_PAGE_NOTES.filter((n) => n.part === 'mao').length,
    []
  );
  const zhongteCount = useMemo(
    () => TEACHER_PAGE_NOTES.filter((n) => n.part === 'zhongte').length,
    []
  );
  const checkedCount = checkedNoteIds.length;
  const progressPct = Math.round((checkedCount / TEACHER_PAGE_NOTES.length) * 100);

  const questionsByKp = useMemo(() => {
    const map: Record<number, typeof ALL_QUESTIONS> = {};
    for (const q of ALL_QUESTIONS) {
      for (const kpId of q.knowledgeIds) {
        if (!map[kpId]) map[kpId] = [];
        map[kpId].push(q);
      }
    }
    return map;
  }, []);

  const filteredNotes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TEACHER_PAGE_NOTES.filter((n) => {
      if (partFilter === 'mao' && n.part !== 'mao') return false;
      if (partFilter === 'zhongte' && n.part !== 'zhongte') return false;
      if (partFilter === 'unchecked' && checkedNoteIds.includes(n.id)) return false;
      if (!q) return true;
      return (
        n.page.toLowerCase().includes(q) ||
        n.chapterCode.toLowerCase().includes(q) ||
        n.title.toLowerCase().includes(q) ||
        n.content.toLowerCase().includes(q) ||
        n.examTip.toLowerCase().includes(q) ||
        n.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [partFilter, query, checkedNoteIds]);

  const audioTrapTable = useMemo(
    () => QUALIFIER_TABLES.find((t) => t.id === 'q-audio-traps') ?? QUALIFIER_TABLES[0],
    []
  );

  const toggleSprintKey = (key: string) => {
    if (!maskSprint) return;
    setRevealedSprint((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const renderPageNoteCard = (note: TeacherPageNote) => {
    const isChecked = checkedNoteIds.includes(note.id);
    const isCardRevealed = Boolean(revealedCardIds[note.id]);
    const relQs = note.relatedKpId ? (questionsByKp[note.relatedKpId] ?? []).slice(0, 6) : [];
    const isExpanded = expandedNoteId === note.id;

    return (
      <article
        key={note.id}
        className={`rounded-2xl border bg-white p-4 shadow-xs transition sm:p-5 ${
          isChecked
            ? 'border-emerald-200 bg-emerald-50/15'
            : note.part === 'mao'
            ? 'border-[#E6C7C2]'
            : 'border-[#E7DFD3]'
        }`}
      >
        <div className="flex flex-wrap items-start justify-between gap-2.5">
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="max-w-full break-words rounded-md bg-[#B91C1C] px-2 py-0.5 font-mono font-bold text-white">
                {note.page}
              </span>
              <span className="rounded-md bg-[#1E3A5F]/10 px-2 py-0.5 font-semibold text-[#1E3A5F]">
                #{note.order} · {note.chapterCode}
              </span>
              <span
                className={`rounded-md px-2 py-0.5 font-medium ${
                  note.part === 'mao'
                    ? 'bg-red-50 text-[#991B1B]'
                    : 'bg-[#F5F0E8] text-[#57534E]'
                }`}
              >
                {note.part === 'mao' ? '毛思想重仓(90%+)' : '中特精简'}
              </span>
              {note.multiTag && (
                <span className="rounded-md bg-amber-100 px-2 py-0.5 font-bold text-amber-900">
                  ★ {note.multiTag}
                </span>
              )}
            </div>
            <h3 className="text-base font-bold leading-snug text-[#1F2329]">{note.title}</h3>
          </div>

          <button
            onClick={() => onToggleNoteChecked(note.id)}
            className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
              isChecked
                ? 'bg-emerald-600 text-white shadow-2xs'
                : 'bg-[#FAF8F5] text-[#57534E] hover:bg-emerald-50 hover:text-emerald-700'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            {isChecked ? '已背会' : '标记已背'}
          </button>
        </div>

        {/* 老师勾画教材原句（默认红笔荧光标重点，支持一键挖空） */}
        <div className="mt-3 rounded-xl bg-[#FAF8F5] p-3.5 text-[15px] leading-7 text-[#292524] sm:text-sm">
          <HighlightClozeText
            text={note.content}
            keywords={note.keywords}
            clozeMode={clozeMode}
            forceReveal={isCardRevealed}
          />
        </div>

        {/* 阅读模式显示红字关键词胶囊；挖空模式显示单卡一键揭晓控制条（防止误点静态 •••） */}
        {clozeMode ? (
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-dashed border-[#DFB4AD] bg-[#FFF8F6] px-3 py-2 text-xs">
            <span className="text-[#7F1D1D]">
              轻点上方虚线遮罩逐词揭晓（共 {note.keywords.length} 处重点）
            </span>
            <button
              onClick={() =>
                setRevealedCardIds((prev) => ({ ...prev, [note.id]: !prev[note.id] }))
              }
              className={`inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1 font-semibold transition ${
                isCardRevealed
                  ? 'bg-[#1F2329] text-white'
                  : 'bg-[#B91C1C] text-white hover:bg-[#991B1B]'
              }`}
            >
              {isCardRevealed ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              {isCardRevealed ? '重新遮盖本卡' : '揭晓本卡全部'}
            </button>
          </div>
        ) : (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {note.keywords.map((kw) => (
              <span
                key={kw}
                className="rounded-md border border-[#F5C2C2] bg-[#FEF2F2] px-2 py-0.5 text-xs font-bold leading-relaxed text-[#991B1B]"
              >
                {kw}
              </span>
            ))}
          </div>
        )}

        {/* 老师原声提醒 / 易错坑 */}
        <div className="mt-2.5 flex items-start gap-2 rounded-xl border border-amber-200/80 bg-amber-50/70 px-3 py-2 text-xs leading-relaxed text-amber-950">
          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
          <span>
            <strong className="text-amber-900">老师提醒：</strong>
            <HighlightTipText text={note.examTip} />
          </span>
        </div>

        {/* 关联真题直览 */}
        {relQs.length > 0 && (
          <div className="mt-2.5 border-t border-[#F2ECE3] pt-2.5">
            <button
              onClick={() => setExpandedNoteId(isExpanded ? null : note.id)}
              className="cursor-pointer text-xs font-semibold text-[#1E3A5F] hover:underline"
            >
              {isExpanded
                ? '收起对应真题/押题 ▲'
                : `刷该页对应真题/押题（展示 ${relQs.length} 题）▼`}
            </button>
            {isExpanded && (
              <div className="mt-2.5 space-y-2.5">
                {relQs.map((q) => (
                  <div
                    key={q.id}
                    className="rounded-xl border border-[#EFEAE2] bg-[#FFFDFB] p-3 text-xs"
                  >
                    <div className="flex flex-wrap items-center gap-1.5 font-semibold leading-relaxed text-[#1F2329]">
                      <span className="rounded bg-[#1E3A5F]/10 px-1.5 py-0.5 text-[11px] font-bold text-[#1E3A5F]">
                        {q.type === 'single' ? '单选' : q.type === 'multi' ? '多选' : '判断'}
                      </span>
                      <span>{q.stem}</span>
                    </div>
                    {q.type !== 'judge' && (
                      <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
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
                    <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-[#F5F0E8] pt-1.5">
                      <span className="font-bold text-emerald-700">
                        答案：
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
      {/* 顶部老师专栏英雄横幅 */}
      <section className="rounded-2xl border border-[#DFB4AD] bg-gradient-to-br from-[#FFF9F7] via-[#FEF4F2] to-[#FCECE8] p-5 shadow-xs sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#B91C1C] px-3 py-1 text-xs font-bold text-white shadow-2xs">
              <Mic className="h-3.5 w-3.5" />
              92 分钟原声录音 × 2023 版教材 PDF 逐页复核 · 已补全老师口头省略原句
            </div>
            <h1 className="text-xl font-extrabold tracking-tight text-[#1F2329] sm:text-2xl">
              老师期末划重点专属一栏（每句都是考点）
            </h1>
            <p className="text-sm font-medium leading-relaxed text-[#7F1D1D]">
              {AUDIO_SPRINT_DATA.weightAlert}
            </p>
            <p className="text-xs leading-relaxed text-[#57534E]">
              📖 已逐页对照 2023 版官方教材 PDF 补齐老师上课口头省略的完整句段；后半本不同印次页码相差 1～3 页，卡片已同步标注「PDF 印刷页（录音口播页）」。
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                onClick={() => onStartPaper(audioPaper, 'exam')}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#B91C1C] px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#991B1B] sm:text-sm"
              >
                <ClipboardList className="h-4 w-4" />
                模拟考：老师原声押题卷（90 题）
              </button>
              <button
                onClick={() => onStartPaper(audioPaper, 'practice')}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#B91C1C]/35 bg-white px-4 py-2 text-xs font-semibold text-[#991B1B] transition hover:bg-[#FEF2F2] sm:text-sm"
              >
                <BookOpen className="h-4 w-4" />
                背题模式刷押题卷
              </button>
            </div>
          </div>

          {/* 进度 + 机读卡铁律紧凑卡 */}
          <div className="w-full shrink-0 space-y-3 rounded-xl border border-[#E6C7C2] bg-white/95 p-4 shadow-xs lg:w-80">
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-[#57534E]">
                <span>老师逐页重点背诵进度</span>
                <span className="font-mono font-bold text-[#B91C1C]">
                  {checkedCount} / {TEACHER_PAGE_NOTES.length}（{progressPct}%）
                </span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#F3E8E5]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#B91C1C] to-emerald-600 transition-all"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
            <div className="border-t border-[#F3EAE7] pt-2.5 text-[11px] leading-relaxed text-[#44403C]">
              <div className="mb-1 font-bold text-[#991B1B]">📌 机读卡铁律（防 0 分）：</div>
              <p>• 2B 铅笔；10 位学号从左<strong>顶格填涂</strong>（后 2 位空）；</p>
              <p>• 右上角科目栏必涂<strong>「毛概」</strong>；多选漏选/多选均 0 分；</p>
              <p>• 判断题无 √×，<strong>正确涂 A，错误涂 B</strong>！</p>
            </div>
          </div>
        </div>
      </section>

      {/* 内部 3 子栏切换 + 工具栏 */}
      <div className="flex flex-col gap-3.5 rounded-2xl border border-[#E7DFD3] bg-white p-4 shadow-xs sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSubTab('pages')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                subTab === 'pages'
                  ? 'bg-[#B91C1C] text-white shadow-xs'
                  : 'bg-[#FAF8F5] text-[#57534E] hover:bg-[#EFEAE2]'
              }`}
            >
              <BookOpen className="h-4 w-4" />
              教材逐页勾画（P1→P261/264 · {TEACHER_PAGE_NOTES.length}条）
            </button>
            <button
              onClick={() => setSubTab('sprint')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                subTab === 'sprint'
                  ? 'bg-[#1E3A5F] text-white shadow-xs'
                  : 'bg-[#FAF8F5] text-[#57534E] hover:bg-[#EFEAE2]'
              }`}
            >
              <Flame className="h-4 w-4" />
              三大押题清单（会议 / 著作 / 两论）
            </button>
            <button
              onClick={() => setSubTab('traps')}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                subTab === 'traps'
                  ? 'bg-[#1F2329] text-white shadow-xs'
                  : 'bg-[#FAF8F5] text-[#57534E] hover:bg-[#EFEAE2]'
              }`}
            >
              <Zap className="h-4 w-4" />
              一字千金陷阱速杀表
            </button>
          </div>

          {subTab === 'pages' && (
            <button
              onClick={() => setClozeMode((v) => !v)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                clozeMode
                  ? 'bg-[#B91C1C] text-white'
                  : 'border border-[#B91C1C]/30 bg-[#FEF2F2] text-[#991B1B] hover:bg-[#FEE2E2]'
              }`}
            >
              {clozeMode ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              {clozeMode ? '挖空背诵中（点击遮罩揭晓）' : '开启挖空背诵'}
            </button>
          )}

          {subTab === 'sprint' && (
            <button
              onClick={() => {
                setMaskSprint((v) => !v);
                setRevealedSprint({});
              }}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                maskSprint
                  ? 'bg-[#B91C1C] text-white'
                  : 'border border-[#B91C1C]/30 bg-[#FEF2F2] text-[#991B1B]'
              }`}
            >
              {maskSprint ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              {maskSprint ? '已开启押题自测（点击揭晓）' : '遮盖答案自测'}
            </button>
          )}

          {subTab === 'traps' && (
            <button
              onClick={() => {
                setMaskTraps((v) => !v);
                setRevealedTraps({});
              }}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                maskTraps
                  ? 'bg-[#B91C1C] text-white'
                  : 'border border-[#B91C1C]/30 bg-[#FEF2F2] text-[#991B1B]'
              }`}
            >
              {maskTraps ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              {maskTraps ? '已遮盖答案（点击行揭晓）' : '遮盖右侧答案自测'}
            </button>
          )}
        </div>

        {/* 逐页勾画区的筛选与搜索 */}
        {subTab === 'pages' && (
          <div className="space-y-2.5 border-t border-[#F2ECE3] pt-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#78716C]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜页码或关键词（如 P18、三湾、唯一宗旨…）"
                className="w-full rounded-xl border border-[#E5DDD2] bg-[#FAF8F5] py-2 pl-10 pr-4 text-sm text-[#1F2329] outline-none transition focus:border-[#B91C1C] focus:bg-white"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setPartFilter('all')}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  partFilter === 'all'
                    ? 'bg-[#1E3A5F] text-white'
                    : 'bg-[#F5F0E8] text-[#57534E] hover:bg-[#E7DFD3]'
                }`}
              >
                全书顺序（{TEACHER_PAGE_NOTES.length} 条）
              </button>
              <button
                onClick={() => setPartFilter('mao')}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  partFilter === 'mao'
                    ? 'bg-[#B91C1C] text-white'
                    : 'bg-red-50 text-[#991B1B] hover:bg-red-100'
                }`}
              >
                🔥 毛思想重仓 90%+（P1–P107 · {maoCount} 条）
              </button>
              <button
                onClick={() => setPartFilter('zhongte')}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  partFilter === 'zhongte'
                    ? 'bg-[#1E3A5F] text-white'
                    : 'bg-[#F5F0E8] text-[#57534E] hover:bg-[#E7DFD3]'
                }`}
              >
                中特精简版（P119–P261/264 · {zhongteCount} 条）
              </button>
              <button
                onClick={() => setPartFilter('unchecked')}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  partFilter === 'unchecked'
                    ? 'bg-emerald-700 text-white'
                    : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                }`}
              >
                仅看未背（{TEACHER_PAGE_NOTES.length - checkedCount} 条）
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 子区 1：按教材页码逐页勾画清单 */}
      {subTab === 'pages' && (
        <div className="space-y-3.5">
          {filteredNotes.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#D6CCC2] bg-white p-10 text-center text-sm text-[#78716C]">
              {partFilter === 'unchecked' && query.trim() === ''
                ? `🎉 太棒了！老师逐页勾画的 ${TEACHER_PAGE_NOTES.length} 条重点你已全部打卡背完！`
                : `未找到匹配“${query}”的条目，请更换关键词。`}
            </div>
          ) : (
            filteredNotes.map(renderPageNoteCard)
          )}
        </div>
      )}

      {/* 子区 2：三大押题清单（会议 / 著作 / 两论） */}
      {subTab === 'sprint' && (
        <div className="space-y-6">
          {/* 押题清单 1：12+3 次会议 */}
          <section className="overflow-hidden rounded-2xl border border-[#E7DFD3] bg-white shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFEAE2] bg-[#FAF8F5] px-5 py-4">
              <div>
                <h3 className="text-base font-bold text-[#1F2329]">
                  押题清单 1：老师口述 12 次必考会议代码全解码（+ 3 次革命会议）
                </h3>
                <p className="mt-0.5 text-xs text-[#78716C]">
                  真题库高频出现，专考“哪次会议干了什么事”防张冠李戴！
                </p>
              </div>
              <span className="rounded-full bg-[#1E3A5F] px-3 py-1 text-xs font-bold text-white">
                代码 2.1 ~ 13.4
              </span>
            </div>
            {/* 手机端专属竖向背诵卡片流（避免多列表格被压成窄长条） */}
            <div className="divide-y divide-[#F2ECE3] md:hidden">
              {[...AUDIO_SPRINT_DATA.meetings, ...AUDIO_SPRINT_DATA.extraMeetings].map((m) => {
                const key = `m-${m.code}`;
                const masked = maskSprint && !revealedSprint[key];
                return (
                  <div
                    key={m.code}
                    onClick={() => toggleSprintKey(key)}
                    className={`space-y-2 p-4 ${maskSprint ? 'cursor-pointer active:bg-[#FAF8F5]' : ''}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="rounded-md bg-[#B91C1C] px-2 py-0.5 font-mono text-xs font-bold text-white">
                          {m.code}
                        </span>
                        <span className="text-sm font-extrabold text-[#1E3A5F]">{m.name}</span>
                      </div>
                      <span className="text-[11px] font-medium text-[#78716C]">
                        {m.year} {m.textbookPage ? `· ${m.textbookPage}` : ''}
                      </span>
                    </div>
                    <div className="rounded-xl bg-[#FAF8F5] p-3 text-sm leading-relaxed text-[#292524]">
                      {masked ? (
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-[#B91C1C]/40 bg-[#EFE5D8] px-3 py-1.5 text-xs font-semibold text-[#7F1D1D] select-none">
                          <Eye className="h-3.5 w-3.5" />
                          点击卡片揭晓核心决策与避坑
                        </span>
                      ) : (
                        <HighlightClozeText text={m.coreDecision} keywords={m.keywords} />
                      )}
                    </div>
                    {!masked && (
                      <div className="rounded-lg bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-950">
                        ⚠️ <HighlightTipText text={m.trap} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* 桌面端清爽 4 列表格 */}
            <div className="hidden overflow-x-auto md:block">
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
                    const masked = maskSprint && !revealedSprint[key];
                    return (
                      <tr
                        key={m.code}
                        onClick={() => toggleSprintKey(key)}
                        className={maskSprint ? 'cursor-pointer hover:bg-[#FAF8F5]' : ''}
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
                            <HighlightClozeText text={m.coreDecision} keywords={m.keywords} />
                          )}
                        </td>
                        <td className="px-4 py-3 text-xs leading-relaxed text-amber-900">
                          {masked ? '•••' : <HighlightTipText text={m.trap} />}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {/* 押题清单 2：6 部毛泽东代表著作 */}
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
                const masked = maskSprint && !revealedSprint[key];
                return (
                  <div
                    key={w.title}
                    onClick={() => toggleSprintKey(key)}
                    className={`rounded-2xl border border-[#E7DFD3] bg-white p-4 shadow-xs transition ${
                      maskSprint ? 'cursor-pointer hover:border-[#B91C1C]/40' : ''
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
                          <p className="font-medium leading-6 text-[#1F2329]">
                            <HighlightClozeText text={w.corePoint} keywords={w.keywords} />
                          </p>
                          <p className="mt-2 rounded-lg bg-amber-50 px-2.5 py-1.5 text-amber-900">
                            ⚠️ <HighlightTipText text={w.trap} />
                          </p>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 押题清单 3：两论四大马原哲学原理 */}
          <section className="space-y-3">
            <div className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-[#1E3A5F]" />
              <h3 className="text-base font-bold text-[#1F2329]">
                押题清单 3：《实践论》《矛盾论》4 大马原哲学联动考点（含老师原声例题）
              </h3>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {AUDIO_SPRINT_DATA.philosophy.map((p, idx) => {
                const key = `p-${idx}`;
                const masked = maskSprint && !revealedSprint[key];
                return (
                  <div
                    key={p.topic}
                    onClick={() => toggleSprintKey(key)}
                    className={`rounded-2xl border border-[#DCE4EE] bg-white p-4 shadow-xs ${
                      maskSprint ? 'cursor-pointer hover:border-[#1E3A5F]' : ''
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-[#1E3A5F] px-2 py-0.5 text-xs font-bold text-white">
                        {p.work}
                      </span>
                      <h4 className="text-sm font-extrabold text-[#1F2329]">{p.topic}</h4>
                    </div>
                    <p className="mt-2.5 text-xs leading-6 text-[#292524]">
                      <HighlightClozeText text={p.coreRule} keywords={p.keywords} />
                    </p>
                    <div className="mt-3 rounded-xl border border-[#E6C7C2] bg-[#FFF8F6] p-3 text-xs">
                      <div className="font-semibold text-[#991B1B]">
                        <HighlightTipText text={p.classicQuestion} />
                      </div>
                      <div className="mt-1.5 font-bold text-emerald-800">
                        {masked ? (
                          <span className="inline-block rounded bg-[#E7E0D5] px-2.5 py-0.5 text-[#78716C] select-none">
                            点击揭晓秒杀答案
                          </span>
                        ) : (
                          <>
                            ✅ 秒杀答案：<HighlightTipText text={p.answerKey} />
                          </>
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

      {/* 子区 3：一字千金陷阱速杀表 */}
      {subTab === 'traps' && (
        <section className="overflow-hidden rounded-2xl border border-[#E7DFD3] bg-white shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFEAE2] bg-[#FAF8F5] px-5 py-4">
            <div>
              <h3 className="text-base font-bold text-[#1F2329]">{audioTrapTable.title}</h3>
              <p className="mt-0.5 text-xs text-[#78716C]">{audioTrapTable.subtitle}</p>
            </div>
            {audioTrapTable.mnemonic && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B91C1C] px-3.5 py-1 text-xs font-bold text-white shadow-xs">
                <Sparkles className="h-3.5 w-3.5" />
                {audioTrapTable.mnemonic}
              </span>
            )}
          </div>
          {/* 手机端上下分层速杀卡片流 */}
          <div className="divide-y divide-[#F2ECE3] md:hidden">
            {audioTrapTable.rows.map((row, idx) => {
              const key = `trap-${idx}`;
              const masked = maskTraps && !revealedTraps[key];
              return (
                <div
                  key={key}
                  onClick={() =>
                    maskTraps && setRevealedTraps((p) => ({ ...p, [key]: !p[key] }))
                  }
                  className={`space-y-1.5 p-4 ${maskTraps ? 'cursor-pointer active:bg-[#FAF8F5]' : ''}`}
                >
                  <div className="text-xs font-semibold text-[#57534E]">{row.cue}</div>
                  <div className="text-sm leading-relaxed">
                    {masked ? (
                      <span className="inline-flex items-center gap-1 rounded-lg border border-dashed border-[#B91C1C]/40 bg-[#EFE5D8] px-3 py-1 text-xs font-semibold text-[#7F1D1D] select-none">
                        <Eye className="h-3.5 w-3.5" /> 点击揭晓精准结论
                      </span>
                    ) : (
                      <span className="font-bold text-[#991B1B]">
                        <HighlightTipText text={row.answer} />
                      </span>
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
                  <th className="w-1/2 px-5 py-3 font-semibold">{audioTrapTable.columns[0]}</th>
                  <th className="w-1/2 px-5 py-3 font-semibold">{audioTrapTable.columns[1]}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F5F0E8]">
                {audioTrapTable.rows.map((row, idx) => {
                  const key = `trap-${idx}`;
                  const masked = maskTraps && !revealedTraps[key];
                  return (
                    <tr
                      key={key}
                      onClick={() =>
                        maskTraps && setRevealedTraps((p) => ({ ...p, [key]: !p[key] }))
                      }
                      className={maskTraps ? 'cursor-pointer hover:bg-[#FAF8F5]' : ''}
                    >
                      <td className="px-5 py-3 font-medium text-[#1F2329]">{row.cue}</td>
                      <td className="px-5 py-3">
                        {masked ? (
                          <span className="inline-block rounded bg-[#E7E0D5] px-3 py-0.5 text-xs text-[#78716C] select-none">
                            点击揭晓精准结论
                          </span>
                        ) : (
                          <span className="font-semibold text-[#991B1B]">
                            <HighlightTipText text={row.answer} />
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* 手机端逐页背诵右下角悬浮快捷切换按钮（随时开关挖空无需滚回顶部） */}
      {subTab === 'pages' && (
        <button
          onClick={() => setClozeMode((v) => !v)}
          className={`fixed bottom-20 right-3.5 z-30 inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold shadow-lg transition md:hidden ${
            clozeMode
              ? 'bg-[#1F2329] text-white'
              : 'bg-[#B91C1C] text-white'
          }`}
        >
          {clozeMode ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
          {clozeMode ? '切回标红' : '挖空背诵'}
        </button>
      )}
    </div>
  );
};
