import React, { useRef, useState } from 'react';
import {
  BookOpen,
  ClipboardCheck,
  Download,
  GraduationCap,
  LayoutDashboard,
  Mic,
  Target,
  Upload,
} from 'lucide-react';
import { ALL_PAPERS, ALL_QUESTIONS, generateRandomExam } from './data';
import { KNOWLEDGE_POINTS } from './data/knowledgeBase';
import { Dashboard } from './components/Dashboard';
import { ExamWorkspace } from './components/ExamWorkspace';
import { KnowledgeHub, KnowledgeTab } from './components/KnowledgeHub';
import { TeacherFocus, TeacherSubTab } from './components/TeacherFocus';
import { WrongBook } from './components/WrongBook';
import { useStudyStore } from './hooks/useStudyStore';
import { ExamPaper } from './types/exam';

type PageTab = 'dashboard' | 'teacher' | 'exam' | 'knowledge' | 'wrong';

export default function App() {
  const {
    state,
    recordAttempt,
    recordSingleWrong,
    toggleWrongMastered,
    removeWrong,
    toggleBookmark,
    toggleKnowledgeMastered,
    toggleTeacherNoteChecked,
    exportBackup,
    importBackup,
  } = useStudyStore();

  const [page, setPage] = useState<PageTab>('dashboard');
  const [activePaper, setActivePaper] = useState<ExamPaper>(ALL_PAPERS[0]);
  const [examMode, setExamMode] = useState<'exam' | 'practice'>('exam');
  const [examSessionKey, setExamSessionKey] = useState(1);
  const [teacherSubTab, setTeacherSubTab] = useState<TeacherSubTab>('pages');
  const [knowledgeTab, setKnowledgeTab] = useState<KnowledgeTab>('chapters');
  const [focusKpId, setFocusKpId] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeWrongCount = Object.values(state.wrongBook).filter((w) => !w.mastered).length;

  const startPaper = (paper: ExamPaper, mode: 'exam' | 'practice') => {
    setActivePaper(paper);
    setExamMode(mode);
    setExamSessionKey((k) => k + 1);
    setPage('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startRandom = (mode: 'exam' | 'practice') => {
    startPaper(generateRandomExam(), mode);
  };

  const goTeacher = (subTab: TeacherSubTab = 'pages') => {
    setTeacherSubTab(subTab);
    setPage('teacher');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const jumpToKnowledge = (kpId: number) => {
    setFocusKpId(kpId);
    setKnowledgeTab('chapters');
    setPage('knowledge');
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        importBackup(String(reader.result));
        alert('学习进度与错题本导入成功！');
      } catch {
        alert('备份文件格式无效，请检查后重试。');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const navItems: {
    id: PageTab;
    label: string;
    mobileLabel: string;
    icon: React.ReactNode;
    badge?: number;
    highlight?: boolean;
  }[] = [
    { id: 'dashboard', label: '复习总览', mobileLabel: '总览', icon: <LayoutDashboard className="h-4 w-4" /> },
    { id: 'teacher', label: '老师重点', mobileLabel: '老师重点', icon: <Mic className="h-4 w-4" />, highlight: true },
    { id: 'exam', label: '模拟考场', mobileLabel: '考场', icon: <ClipboardCheck className="h-4 w-4" /> },
    { id: 'knowledge', label: '知识点总库', mobileLabel: '知识库', icon: <BookOpen className="h-4 w-4" /> },
    { id: 'wrong', label: '错题本', mobileLabel: '错题本', icon: <Target className="h-4 w-4" />, badge: activeWrongCount },
  ];

  const handleSelectNav = (id: PageTab) => {
    setPage(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1F2329]">
      {/* 顶部固定导航（手机端精简不裁切，桌面端完整 5 栏导航） */}
      <header className="sticky top-0 z-40 border-b border-[#E7DFD3] bg-[#FFFDF9]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3.5 py-2.5 sm:px-4 sm:py-3">
          <button
            onClick={() => handleSelectNav('dashboard')}
            className="flex min-w-0 shrink-0 cursor-pointer items-center gap-2 text-left sm:gap-2.5"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#B91C1C] text-white shadow-xs sm:h-9 sm:w-9">
              <GraduationCap className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
            <div className="min-w-0">
              <div className="truncate text-sm font-extrabold tracking-tight text-[#1F2329]">
                毛概期末复习系统
              </div>
              <div className="hidden text-[11px] text-[#78716C] lg:block">
                {ALL_PAPERS.length} 套全真卷 {ALL_QUESTIONS.length} 题 · {KNOWLEDGE_POINTS.length} 考点 · 老师划重点
              </div>
              <div className="truncate text-[10px] text-[#78716C] md:hidden">
                毛思想重仓 90%+ · 手机背诵与刷题
              </div>
            </div>
          </button>

          {/* 桌面端顶部 5 栏导航 */}
          <nav className="hidden items-center gap-1 rounded-xl bg-[#F3EEE6] p-1 md:flex">
            {navItems.map((item) => {
              const active = page === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelectNav(item.id)}
                  className={`relative inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
                    active
                      ? item.highlight
                        ? 'bg-[#B91C1C] text-white shadow-2xs'
                        : 'bg-white text-[#1F2329] shadow-2xs'
                      : item.highlight
                      ? 'text-[#991B1B] hover:bg-[#FEE2E2]/70'
                      : 'text-[#57534E] hover:text-[#1F2329]'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="rounded-full bg-[#B91C1C] px-1.5 py-0.2 text-[10px] font-bold text-white">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* 备份导入导出（手机端以紧凑图标展示，桌面端带文字） */}
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              onClick={exportBackup}
              title="导出学习进度与错题本 JSON"
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#E5DDD2] bg-white px-2 py-1.5 text-xs font-medium text-[#57534E] hover:bg-[#FAF8F5] sm:px-2.5"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">导出</span>
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              title="导入备份 JSON"
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#E5DDD2] bg-white px-2 py-1.5 text-xs font-medium text-[#57534E] hover:bg-[#FAF8F5] sm:px-2.5"
            >
              <Upload className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">导入</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportFile}
              className="hidden"
            />
          </div>
        </div>
      </header>

      {/* 主内容容器（手机端预留底部固定 TabBar / 考场操控条留白） */}
      <main
        className={`mx-auto max-w-6xl px-3.5 py-4 sm:px-4 sm:py-8 ${
          page === 'exam' ? 'pb-24 lg:pb-8' : 'pb-24 md:pb-8'
        }`}
      >
        {page === 'dashboard' && (
          <Dashboard
            store={state}
            onStartPaper={startPaper}
            onStartRandom={startRandom}
            onGoTeacher={goTeacher}
            onGoKnowledge={(t = 'chapters') => {
              setFocusKpId(null);
              setKnowledgeTab(t);
              setPage('knowledge');
            }}
            onGoWrongBook={() => setPage('wrong')}
          />
        )}

        {page === 'teacher' && (
          <TeacherFocus
            initialSubTab={teacherSubTab}
            checkedNoteIds={state.checkedTeacherNoteIds}
            onToggleNoteChecked={toggleTeacherNoteChecked}
            onStartPaper={startPaper}
          />
        )}

        {page === 'exam' && (
          <ExamWorkspace
            key={examSessionKey}
            paper={activePaper}
            mode={examMode}
            bookmarks={state.bookmarks}
            onToggleBookmark={toggleBookmark}
            onFinishExam={recordAttempt}
            onRecordPracticeWrong={recordSingleWrong}
            onExit={() => setPage('dashboard')}
            onJumpToKnowledge={jumpToKnowledge}
          />
        )}

        {page === 'knowledge' && (
          <KnowledgeHub
            initialTab={knowledgeTab}
            focusKnowledgeId={focusKpId}
            masteredIds={state.masteredKnowledgeIds}
            onToggleMastered={toggleKnowledgeMastered}
            onGoTeacher={goTeacher}
          />
        )}

        {page === 'wrong' && (
          <WrongBook
            store={state}
            onStartWrongPractice={(paper) => startPaper(paper, 'practice')}
            onToggleMastered={toggleWrongMastered}
            onRemoveWrong={removeWrong}
            onToggleBookmark={toggleBookmark}
            onJumpToKnowledge={jumpToKnowledge}
          />
        )}
      </main>

      {/* 手机端底部固定 5 格原生 TabBar（模拟考场页自动让位给吸底切题栏） */}
      {page !== 'exam' && (
        <nav
          aria-label="移动端主导航"
          className="pb-safe fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-[#E7DFD3] bg-[#FFFDF9]/95 px-1 pt-1.5 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] backdrop-blur-md md:hidden"
        >
          {navItems.map((item) => {
            const active = page === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelectNav(item.id)}
                className={`relative flex cursor-pointer flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] font-semibold transition ${
                  active
                    ? item.highlight
                      ? 'bg-[#FEF2F2] text-[#B91C1C]'
                      : 'text-[#1E3A5F]'
                    : item.highlight
                    ? 'text-[#991B1B]'
                    : 'text-[#78716C]'
                }`}
              >
                <span className="relative">
                  {item.icon}
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="absolute -right-2.5 -top-1.5 rounded-full bg-[#B91C1C] px-1 text-[9px] font-bold leading-4 text-white">
                      {item.badge > 99 ? '99+' : item.badge}
                    </span>
                  )}
                </span>
                <span className="leading-tight">{item.mobileLabel}</span>
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
}
