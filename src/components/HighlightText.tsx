import React, { useEffect, useState } from 'react';

/**
 * 统一的正文关键词重点标红 + 一键挖空背诵组件：
 * - 默认阅读模式（clozeMode=false）：将核心关键词自动用醒目荧光红底粗体高亮；
 * - 挖空背诵模式（clozeMode=true）：将核心关键词遮盖为可点击显隐的填空块，
 *   并支持通过 forceReveal 一键切换本张卡片的全部填空显隐。
 */
export const HighlightClozeText: React.FC<{
  text: string;
  keywords: string[];
  clozeMode?: boolean;
  forceReveal?: boolean;
}> = ({ text, keywords, clozeMode = false, forceReveal = false }) => {
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});

  useEffect(() => {
    setRevealed({});
  }, [clozeMode, text, forceReveal]);

  const cleanKeywords = Array.from(new Set(keywords.map((k) => k.trim()).filter(Boolean)));
  if (cleanKeywords.length === 0) {
    return <span>{text}</span>;
  }

  // 按长度降序匹配，确保长短语优先命中不被短词截断
  const sorted = [...cleanKeywords].sort((a, b) => b.length - a.length);
  const escaped = sorted.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`(${escaped.join('|')})`, 'g');
  const parts = text.split(regex);
  const kwSet = new Set(cleanKeywords);

  return (
    <>
      {parts.map((part, idx) => {
        if (!kwSet.has(part)) return <React.Fragment key={idx}>{part}</React.Fragment>;

        if (!clozeMode) {
          return (
            <mark key={idx} className="kw-highlight">
              {part}
            </mark>
          );
        }

        const isShown = revealed[idx] !== undefined ? revealed[idx] : forceReveal;
        return (
          <span
            key={idx}
            role="button"
            tabIndex={0}
            onClick={() => setRevealed((p) => ({ ...p, [idx]: !isShown }))}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setRevealed((p) => ({ ...p, [idx]: !isShown }));
              }
            }}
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

/**
 * 老师提醒 / 易错陷阱自动荧光高亮组件：
 * 自动高亮引号内关键词（“...” / 「...」）、书名（《...》）及题型/警示短语
 */
const TIP_HIGHLIGHT_REGEX =
  /(“[^”]+”|「[^」]+」|《[^》]+》|多选\s*4\s*选\s*[234]|4\s*选\s*[234]|绝不是|严禁|不能互换|不可颠倒|必错|判错|全错|唯一宗旨|基本完成|彻底否定|联合专政|先“[^”]+”)/g;

export const HighlightTipText: React.FC<{ text: string }> = ({ text }) => {
  const parts = text.split(TIP_HIGHLIGHT_REGEX);
  return (
    <>
      {parts.map((part, idx) => {
        if (!part) return null;
        if (idx % 2 === 1) {
          return (
            <mark key={idx} className="kw-tip">
              {part}
            </mark>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
};
