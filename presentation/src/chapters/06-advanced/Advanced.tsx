import type { ChapterStepProps } from "../../registry/types";
import "./Advanced.css";

/**
 * Chapter 6: advanced — 进阶用法
 * Visual: Time box concept + 52+17 variant
 */
export default function AdvancedChapter({ step }: ChapterStepProps) {
  // Step 0: Time box concept
  if (step === 0) {
    return (
      <div className="cd-scene cd-scene-dark">
        <div className="cd-adv-layout">
          <div className="cd-adv-kicker">进阶用法</div>
          <div className="cd-adv-title">时间盒</div>
          <div className="cd-adv-rule" />
          <div className="cd-adv-desc">给一个任务框死若干个番茄</div>
        </div>
        <StepDots step={0} total={4} />
      </div>
    );
  }

  // Step 1: Time box visualization
  if (step === 1) {
    return (
      <div className="cd-scene cd-scene-light">
        <div className="cd-box-layout">
          <div className="cd-box-task-label">任务</div>
          <div className="cd-box-task-name">写一份报告</div>
          <div className="cd-box-pomos">
            {[
              { num: 1, done: true },
              { num: 2, done: true },
              { num: 3, done: false },
            ].map(pomo => (
              <div key={pomo.num} className={`cd-pomo-unit ${pomo.done ? "cd-pomo-done" : "cd-pomo-next"}`}>
                <div className="cd-pomo-inner">
                  <span className="cd-pomo-num">{pomo.num}</span>
                </div>
                {pomo.done
                  ? <svg className="cd-pomo-check" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                  : null
                }
              </div>
            ))}
          </div>
          <div className="cd-box-arrow">→</div>
          <div className="cd-box-result">
            <div className="cd-result-label">到点交付</div>
            <div className="cd-result-sub">不管做到哪</div>
          </div>
        </div>
        <StepDots step={1} total={4} />
      </div>
    );
  }

  // Step 2: 52+17 variant
  if (step === 2) {
    return (
      <div className="cd-scene cd-scene-dark">
        <div className="cd-var-layout">
          <div className="cd-var-title">52 + 17 变体</div>
          <div className="cd-var-calc">
            <div className="cd-calc-block">
              <div className="cd-calc-num">52</div>
              <div className="cd-calc-label">分钟工作</div>
            </div>
            <div className="cd-calc-plus">+</div>
            <div className="cd-calc-block">
              <div className="cd-calc-num">17</div>
              <div className="cd-calc-label">分钟休息</div>
            </div>
          </div>
          <div className="cd-var-day">
            <div className="cd-day-label">按一天八小时推算</div>
            <div className="cd-day-eq">8h ≈ 52×6 + 17×6</div>
          </div>
          <div className="cd-var-6">6 个循环 / 天</div>
        </div>
        <StepDots step={2} total={4} />
      </div>
    );
  }

  // Step 3: Recommendation
  return (
    <div className="cd-scene cd-scene-light">
      <div className="cd-rec-layout">
        <div className="cd-rec-main">
          <div className="cd-rec-line1">先让25分钟</div>
          <div className="cd-rec-line2">成为习惯。</div>
        </div>
        <div className="cd-rec-divider" />
        <div className="cd-rec-sub">
          别一上来就用 52+17<br/>
          那会让你抗拒。
        </div>
        <div className="cd-rec-step-flow">
          <div className="cd-rec-step">
            <div className="cd-rec-step-num">25</div>
            <div className="cd-rec-step-label">基础</div>
          </div>
          <div className="cd-rec-arrow">→</div>
          <div className="cd-rec-step">
            <div className="cd-rec-step-num">52</div>
            <div className="cd-rec-step-label">进阶</div>
          </div>
        </div>
      </div>
      <StepDots step={3} total={4} />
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
