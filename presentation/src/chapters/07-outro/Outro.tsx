import { MaskReveal } from "../../components/MaskReveal";
import type { ChapterStepProps } from "../../registry/types";
import "./Outro.css";

/**
 * Chapter 7: outro — 结语 + CTA
 * Visual: Structure message → Execution philosophy → Tonight's CTA
 */
export default function OutroChapter({ step }: ChapterStepProps) {
  // Step 0: Not magic, it's structure
  if (step === 0) {
    return (
      <div className="cd-scene cd-scene-dark">
        <div className="cd-outro-layout">
          <MaskReveal show duration={700}>
            <div className="cd-outro-kicker">所以你看</div>
          </MaskReveal>
          <MaskReveal show duration={900} delay={200}>
            <h1 className="cd-outro-strike">番茄法不是魔法，</h1>
          </MaskReveal>
          <MaskReveal show duration={900} delay={600}>
            <div className="cd-outro-struct">是一个结构。</div>
          </MaskReveal>
          <MaskReveal show duration={600} delay={1000}>
            <div className="cd-outro-rule" />
          </MaskReveal>
        </div>
        <StepDots step={0} total={3} />
      </div>
    );
  }

  // Step 1: Morning decision, execution
  if (step === 1) {
    return (
      <div className="cd-scene cd-scene-light">
        <div className="cd-flow-layout">
          <div className="cd-flow-title">它让你不用每天重新决定现在干什么</div>
          <div className="cd-flow-arrow-down">↓</div>
          <div className="cd-flow-reason">
            <div className="cd-flow-reason-text">因为那个决定</div>
            <div className="cd-flow-reason-highlight">早上已经做完了</div>
          </div>
          <div className="cd-flow-cta">剩下的就是执行。</div>
          <div className="cd-flow-tools">
            <div className="cd-tool-ment">工具不解决问题，</div>
            <div className="cd-tool-person">是人用工具解决问题。</div>
          </div>
        </div>
        <StepDots step={1} total={3} />
      </div>
    );
  }

  // Step 2: Tonight's CTA
  return (
    <div className="cd-scene cd-scene-dark">
      <div className="cd-cta-layout">
        <div className="cd-cta-time">今晚睡前</div>
        <div className="cd-cta-action">
          <div className="cd-cta-step">找一张纸，</div>
          <div className="cd-cta-step">把明天的事列出来。</div>
        </div>
        <div className="cd-cta-equals">=</div>
        <div className="cd-cta-result">
          <div className="cd-cta-pomo">
            <svg viewBox="0 0 80 90" className="cd-cta-tomato">
              <ellipse cx="40" cy="52" rx="34" ry="31" fill="var(--accent)"/>
              <path d="M40 21 C40 21 28 8 20 14 C12 20 13 32 24 37 L40 37 Z" fill="var(--surface)"/>
              <path d="M40 21 C40 21 52 8 60 14 C68 20 67 32 56 37 L40 37 Z" fill="var(--surface)"/>
            </svg>
          </div>
          <div className="cd-cta-label">你的第一个番茄</div>
        </div>
        <MaskReveal show duration={800} delay={800}>
          <div className="cd-cta-try">试试看，评论区告诉我它对你有没有用。</div>
        </MaskReveal>
      </div>
      <StepDots step={2} total={3} />
    </div>
  );
}

function StepDots({ step, total }: { step: number; total: number }) {
  return (
    <div className="cd-step-dots">
      {Array.from({ length: total }, (_, i) => (
        <div key={i} className={`cd-dot ${i === step ? "cd-dot-active" : ""}`} />
      ))}
    </div>
  );
}
