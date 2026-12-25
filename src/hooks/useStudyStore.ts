import { useCallback, useEffect, useState } from 'react';
import { ExamAttempt, StudyStoreState } from '../types/exam';

const STORAGE_KEY = 'maogai_review_store_v1';

const DEFAULT_STATE: StudyStoreState = {
  attempts: [],
  wrongBook: {},
  bookmarks: [],
  masteredKnowledgeIds: [],
  checkedTeacherNoteIds: [],
};

function loadState(): StudyStoreState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<StudyStoreState>;
    return {
      attempts: Array.isArray(parsed.attempts) ? parsed.attempts : [],
      wrongBook: parsed.wrongBook && typeof parsed.wrongBook === 'object' ? parsed.wrongBook : {},
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      masteredKnowledgeIds: Array.isArray(parsed.masteredKnowledgeIds) ? parsed.masteredKnowledgeIds : [],
      checkedTeacherNoteIds: Array.isArray(parsed.checkedTeacherNoteIds) ? parsed.checkedTeacherNoteIds : [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useStudyStore() {
  const [state, setState] = useState<StudyStoreState>(loadState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // 忽略无痕模式或存储满错误
    }
  }, [state]);

  const recordAttempt = useCallback((attempt: ExamAttempt, wrongEntries: { qid: string; ans: string[] }[]) => {
    setState((prev) => {
      const nextWrong = { ...prev.wrongBook };
      const now = Date.now();
      for (const { qid, ans } of wrongEntries) {
        const existing = nextWrong[qid];
        nextWrong[qid] = {
          questionId: qid,
          wrongCount: (existing?.wrongCount ?? 0) + 1,
          lastWrongAnswer: ans,
          lastWrongAt: now,
          mastered: false,
        };
      }
      return {
        ...prev,
        attempts: [attempt, ...prev.attempts].slice(0, 50),
        wrongBook: nextWrong,
      };
    });
  }, []);

  const recordSingleWrong = useCallback((qid: string, ans: string[]) => {
    setState((prev) => {
      const existing = prev.wrongBook[qid];
      return {
        ...prev,
        wrongBook: {
          ...prev.wrongBook,
          [qid]: {
            questionId: qid,
            wrongCount: (existing?.wrongCount ?? 0) + 1,
            lastWrongAnswer: ans,
            lastWrongAt: Date.now(),
            mastered: false,
          },
        },
      };
    });
  }, []);

  const toggleWrongMastered = useCallback((qid: string) => {
    setState((prev) => {
      const rec = prev.wrongBook[qid];
      if (!rec) return prev;
      return {
        ...prev,
        wrongBook: {
          ...prev.wrongBook,
          [qid]: { ...rec, mastered: !rec.mastered },
        },
      };
    });
  }, []);

  const removeWrong = useCallback((qid: string) => {
    setState((prev) => {
      const next = { ...prev.wrongBook };
      delete next[qid];
      return { ...prev, wrongBook: next };
    });
  }, []);

  const toggleBookmark = useCallback((qid: string) => {
    setState((prev) => {
      const exists = prev.bookmarks.includes(qid);
      return {
        ...prev,
        bookmarks: exists ? prev.bookmarks.filter((id) => id !== qid) : [qid, ...prev.bookmarks],
      };
    });
  }, []);

  const toggleKnowledgeMastered = useCallback((kpId: number) => {
    setState((prev) => {
      const exists = prev.masteredKnowledgeIds.includes(kpId);
      return {
        ...prev,
        masteredKnowledgeIds: exists
          ? prev.masteredKnowledgeIds.filter((id) => id !== kpId)
          : [...prev.masteredKnowledgeIds, kpId],
      };
    });
  }, []);

  const toggleTeacherNoteChecked = useCallback((noteId: string) => {
    setState((prev) => {
      const exists = prev.checkedTeacherNoteIds.includes(noteId);
      return {
        ...prev,
        checkedTeacherNoteIds: exists
          ? prev.checkedTeacherNoteIds.filter((id) => id !== noteId)
          : [...prev.checkedTeacherNoteIds, noteId],
      };
    });
  }, []);

  const exportBackup = useCallback(() => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `maogai-review-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [state]);

  const importBackup = useCallback((jsonText: string) => {
    const parsed = JSON.parse(jsonText) as Partial<StudyStoreState>;
    setState({
      attempts: Array.isArray(parsed.attempts) ? parsed.attempts : [],
      wrongBook: parsed.wrongBook && typeof parsed.wrongBook === 'object' ? parsed.wrongBook : {},
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      masteredKnowledgeIds: Array.isArray(parsed.masteredKnowledgeIds) ? parsed.masteredKnowledgeIds : [],
      checkedTeacherNoteIds: Array.isArray(parsed.checkedTeacherNoteIds) ? parsed.checkedTeacherNoteIds : [],
    });
  }, []);

  return {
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
  };
}
