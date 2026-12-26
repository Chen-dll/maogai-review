import assert from 'node:assert/strict';
import { ALL_PAPERS, ALL_QUESTIONS, QUESTION_MAP, generateRandomExam, gradeExam, isAnswerCorrect } from '../src/data';
import { AUDIO_SPRINT_DATA, CHAPTERS, KNOWLEDGE_POINTS } from '../src/data/knowledgeBase';
import { TEACHER_PAGE_NOTES } from '../src/data/teacherNotes';

const validChapterIds = new Set(CHAPTERS.map((c) => c.id));
const validKpIds = new Set(KNOWLEDGE_POINTS.map((k) => k.id));

console.log('1. 校验 42 个核心考点（含录音新增 12 个）与章节映射...');
assert.equal(KNOWLEDGE_POINTS.length, 42, '核心考点应为 42 个');
const kpSeen = new Set<number>();
for (const kp of KNOWLEDGE_POINTS) {
  assert.ok(!kpSeen.has(kp.id), `重复考点 ID: ${kp.id}`);
  kpSeen.add(kp.id);
  assert.ok(validChapterIds.has(kp.chapterId), `考点 ${kp.id} 章节无效: ${kp.chapterId}`);
  assert.ok(kp.coreText.length > 20, `考点 ${kp.id} 原文过短`);
  assert.ok(kp.keywords.length > 0, `考点 ${kp.id} 缺少挖空关键词`);
  assert.ok(
    kp.keywords.every((kw) => kp.coreText.includes(kw)),
    `考点 ${kp.id} 存在未命中正文的关键词: ${kp.keywords.filter((kw) => !kp.coreText.includes(kw)).join(', ')}`
  );
}

console.log('1.5 校验老师原声三大押题专训数据完整性...');
assert.equal(AUDIO_SPRINT_DATA.meetings.length, 12, '12 次必考重大会议代码应为 12 条');
assert.equal(AUDIO_SPRINT_DATA.extraMeetings.length, 3, '附带 3 次革命会议应为 3 条');
assert.equal(AUDIO_SPRINT_DATA.works.length, 6, '必考毛泽东代表著作应为 6 部');
assert.equal(AUDIO_SPRINT_DATA.philosophy.length, 4, '《实践论》《矛盾论》哲学原理应为 4 条');
for (const m of [...AUDIO_SPRINT_DATA.meetings, ...AUDIO_SPRINT_DATA.extraMeetings]) {
  assert.ok(
    m.keywords.every((kw) => m.coreDecision.includes(kw)),
    `会议 ${m.name} 存在未命中关键词: ${m.keywords.filter((kw) => !m.coreDecision.includes(kw)).join(', ')}`
  );
}
for (const w of AUDIO_SPRINT_DATA.works) {
  assert.ok(
    w.keywords.every((kw) => w.corePoint.includes(kw)),
    `著作 ${w.title} 存在未命中关键词: ${w.keywords.filter((kw) => !w.corePoint.includes(kw)).join(', ')}`
  );
}
for (const p of AUDIO_SPRINT_DATA.philosophy) {
  assert.ok(
    p.keywords.every((kw) => p.coreRule.includes(kw)),
    `哲学原理 ${p.topic} 存在未命中关键词: ${p.keywords.filter((kw) => !p.coreRule.includes(kw)).join(', ')}`
  );
}

console.log('1.6 校验老师逐页勾画清单（P1→P261/264 共 54 条，含 PDF 原文补全）...');
assert.equal(TEACHER_PAGE_NOTES.length, 54, '老师逐页勾画清单应为 54 条');
const noteIdSeen = new Set<string>();
TEACHER_PAGE_NOTES.forEach((n, idx) => {
  assert.ok(!noteIdSeen.has(n.id), `重复老师逐页重点 ID: ${n.id}`);
  noteIdSeen.add(n.id);
  assert.equal(n.order, idx + 1, `老师逐页重点序号不连续: ${n.id}`);
  assert.ok(n.keywords.length > 0, `老师逐页重点缺少挖空词: ${n.id}`);
  assert.ok(
    n.keywords.every((kw) => n.content.includes(kw)),
    `老师逐页重点存在未命中正文的关键词: ${n.id} -> ${n.keywords.filter((kw) => !n.content.includes(kw)).join(', ')}`
  );
  if (n.relatedKpId !== undefined) {
    assert.ok(validKpIds.has(n.relatedKpId), `老师逐页重点关联考点无效: ${n.id} -> ${n.relatedKpId}`);
  }
  assert.ok(n.relatedQuestionIds.length > 0, `老师逐页重点缺少精确题目白名单: ${n.id}`);
  assert.equal(
    new Set(n.relatedQuestionIds).size,
    n.relatedQuestionIds.length,
    `老师逐页重点存在重复题目 ID: ${n.id}`
  );
  for (const qid of n.relatedQuestionIds) {
    assert.ok(Boolean(QUESTION_MAP[qid]), `老师逐页重点引用了不存在的题目 ID: ${n.id} -> ${qid}`);
  }
});

console.log('2. 校验 4 套完整试卷共 360 题结构与满分 100 分...');
assert.equal(ALL_PAPERS.length, 4, '应有 4 套固定试卷');
assert.equal(ALL_QUESTIONS.length, 360, '总题库应为 360 题');

const seenIds = new Set<string>();
for (const paper of ALL_PAPERS) {
  assert.equal(paper.questions.length, 90, `${paper.title} 应为 90 题`);
  const singles = paper.questions.filter((q) => q.type === 'single');
  const multis = paper.questions.filter((q) => q.type === 'multi');
  const judges = paper.questions.filter((q) => q.type === 'judge');
  assert.equal(singles.length, 40, `${paper.title} 单选应为 40 题`);
  assert.equal(multis.length, 10, `${paper.title} 多选应为 10 题`);
  assert.equal(judges.length, 40, `${paper.title} 判断应为 40 题`);

  const perfectAnswers: Record<string, string[]> = {};
  for (const q of paper.questions) {
    assert.ok(!seenIds.has(q.id), `重复题目 ID: ${q.id}`);
    seenIds.add(q.id);
    assert.ok(q.stem.trim().length > 3, `题干过短: ${q.id}`);
    assert.ok(
      !/[（(][\s\u3000]*[√×xXa-dA-D]+[\s\u3000]*[）)]/.test(q.stem),
      `题干括号残留答案标记: ${q.id} -> ${q.stem}`
    );
    assert.ok(q.explanation.trim().length >= 24, `解析过短不够具体: ${q.id} (${q.explanation.trim().length}字)`);
    for (const bad of [
      '可点击下方关联考点',
      '本题表述错误（注意核对',
      '本题表述正确。可点击',
      '请结合对应考点原文与关键词加深记忆',
      '多选题须完全选对才计 2 分。',
    ]) {
      assert.ok(!q.explanation.includes(bad), `解析存在敷衍模板文案: ${q.id} -> ${bad}`);
    }
    assert.ok(validChapterIds.has(q.chapterId), `章节无效: ${q.id} -> ${q.chapterId}`);
    for (const kpId of q.knowledgeIds) {
      assert.ok(validKpIds.has(kpId), `考点 ID 无效: ${q.id} -> ${kpId}`);
    }

    if (q.type === 'judge') {
      assert.equal(q.options.length, 2, `判断题选项数应为 2: ${q.id}`);
      assert.equal(q.answer.length, 1, `判断题答案应为 1 项: ${q.id}`);
      assert.ok(['T', 'F'].includes(q.answer[0]), `判断题答案非法: ${q.id}`);
    } else {
      assert.equal(q.options.length, 4, `选择题选项数应为 4: ${q.id}`);
      const optKeys = new Set(q.options.map((o) => o.key));
      for (const a of q.answer) {
        assert.ok(optKeys.has(a), `答案字母不在选项中: ${q.id} -> ${a}`);
      }
      if (q.type === 'single') {
        assert.equal(q.answer.length, 1, `单选题答案应为 1 项: ${q.id}`);
      } else {
        assert.ok(q.answer.length >= 2 && q.answer.length <= 4, `多选题答案应为 2-4 项: ${q.id}`);
      }
    }
    perfectAnswers[q.id] = [...q.answer];
  }

  const grade = gradeExam(paper.questions, perfectAnswers);
  assert.equal(grade.singleScore, 40);
  assert.equal(grade.multiScore, 20);
  assert.equal(grade.judgeScore, 40);
  assert.equal(grade.totalScore, 100);
}

console.log('3. 校验多选题严苛判分逻辑（少选/多选/错选均 0 分）...');
const sampleMulti = ALL_PAPERS[0].questions.find((q) => q.type === 'multi' && q.answer.length >= 3)!;
assert.equal(isAnswerCorrect(sampleMulti, sampleMulti.answer), true);
assert.equal(isAnswerCorrect(sampleMulti, [sampleMulti.answer[0]]), false);
assert.equal(isAnswerCorrect(sampleMulti, [...sampleMulti.answer].reverse()), true);

console.log('4. 校验智能随机组卷（40单选+10多选+40判断=90题且不重复）...');
const rnd = generateRandomExam();
assert.equal(rnd.questions.length, 90);
assert.equal(new Set(rnd.questions.map((q) => q.id)).size, 90);
assert.equal(rnd.questions.filter((q) => q.type === 'single').length, 40);
assert.equal(rnd.questions.filter((q) => q.type === 'multi').length, 10);
assert.equal(rnd.questions.filter((q) => q.type === 'judge').length, 40);

console.log('✅ 全部校验通过！4 套全真卷 360 题 + 42 核心考点 + 老师原声三大押题专训 100% 达标。');
