import { MaskReveal } from "../../components/MaskReveal";
import type { ChapterStepProps } from "../../registry/types";
import "./Coldopen.css";

/**
 * Coldopen Chapter — 钩子
 *
 * 4 steps with rich CSS/SVG illustrations:
 * - Step 0: Dark intro — large question text + subtle tomato silhouette
 * - Step 1: Morning desk scene — notepad, coffee, clock showing AM
 * - Step 2: Evening desk scene — lamp, phone, result card with 2/5 done
 * - Step 3: Hook reveal — strikethrough + bold accent statement
 */
export default function ColdopenChapter({ step }: ChapterStepProps) {
  // ── Step 0: Dark intro — question
  if (step === 0) {
    return (
      <div className="cd-scene cd-scene-dark">
        <div className="cd-step0-layout">
          {/* subtle tomato bg decoration */}
          <svg className="cd-bg-tomato" width="480" height="480" viewBox="0 0 480 480">
            <ellipse cx="240" cy="260" rx="200" ry="190" fill="white" />
            <path d="M240 70 C240 70 200 30 160 50 C120 70 120 120 160 140 L240 140 Z" fill="white" />
            <ellipse cx="240" cy="260" rx="200" ry="190" fill="white" opacity="0.5" />
          </svg>

          <div className="cd-question-wrap">
            <MaskReveal show duration={900}>
              <h1 className="cd-question">你有没有这种感觉。</h1>
            </MaskReveal>
          </div>

          <div className="cd-hint-row">
            <span className="cd-hint-text">点击继续</span>
            <span className="cd-hint-arrow">→</span>
          </div>
        </div>
        <StepDots step={0} total={4} />
      </div>
    );
  }

  // ── Step 1: Morning desk scene
  if (step === 1) {
    return (
      <div className="cd-scene cd-scene-light">
        <div className="cd-time-badge">
          <svg className="cd-sunicon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="5" />
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="12" y1="21" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="3" y2="12" />
            <line x1="21" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
          </svg>
          <span className="cd-time-text">早 8:00</span>
        </div>

        <div className="cd-morning-layout">
          {/* notepad illustration */}
          <div className="cd-notepad">
            <div className="cd-notepad-header">TODO</div>
            <div className="cd-notepad-lines">
              {[0,1,2,3,4].map(i => <div key={i} className="cd-line" />)}
            </div>
          </div>

          {/* coffee mug */}
          <div className="cd-mug">
            <div className="cd-mug-steam">
              <div className="cd-steam-line" />
              <div className="cd-steam-line" />
              <div className="cd-steam-line" />
            </div>
            <div className="cd-mug-body">
              <div className="cd-mug-handle" />
            </div>
          </div>

          {/* plan card */}
          <div className="cd-plan-card">
            <div className="cd-plan-header">
              <span className="cd-plan-title">今日计划</span>
              <span className="cd-plan-count">5 项</span>
            </div>
            <div className="cd-plan-items">
              {[0,1,2,3,4].map(i => (
                <div key={i} className="cd-plan-item">
                  <div className="cd-box" />
                  <span className="cd-item-text">待办事项 {i+1}</span>
                </div>
              ))}
            </div>
          </div>

          {/* clock */}
          <div className="cd-clock">
            <div className="cd-clock-face">
              <div className="cd-clock-hand cd-hand-hour" />
              <div className="cd-clock-hand cd-hand-minute" />
              <div className="cd-clock-center" />
            </div>
            <span className="cd-clock-label">AM 8:00</span>
          </div>
        </div>

        <div className="cd-scene-label-top">计划</div>
        <StepDots step={1} total={4} />
      </div>
    );
  }

  // ── Step 2: Evening result scene
  if (step === 2) {
    return (
      <div className="cd-scene cd-scene-light">
        <div className="cd-time-badge">
          <svg className="cd-moon-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
          <span className="cd-time-text">晚 22:00</span>
        </div>

        <div className="cd-evening-layout">
          {/* desk lamp */}
          <div className="cd-lamp">
            <div className="cd-lamp-shade" />
            <div className="cd-lamp-arm" />
            <div className="cd-lamp-base" />
          </div>

          {/* result card */}
          <div className="cd-result-card">
            <div className="cd-result-header">
              <span className="cd-result-title">完成情况</span>
              <span className="cd-result-count">2 / 5</span>
            </div>
            <div className="cd-result-items">
              {[0,1,2,3,4].map(i => {
                const done = i < 2;
                return (
                  <div key={i} className="cd-result-item">
                    {done ? (
                      <div className="cd-box-done">
                        <svg className="cd-check-icon" viewBox="0 0 24 24">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </div>
                    ) : (
                      <div className="cd-box-miss" />
                    )}
                    <span className={done ? "cd-item-done" : "cd-item-miss"}>
                      {done ? "已完成事项" : "未完成事项"} {i+1}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* phone with notifications */}
          <div className="cd-phone">
            <div className="cd-phone-screen">
              <div className="cd-phone-notch" />
              {[0,1,2].map(i => <div key={i} className="cd-notif-line" />)}
            </div>
          </div>

          {/* cat silhouette */}
          <svg className="cd-cat" width="80" height="60" viewBox="0 0 80 60">
            <ellipse cx="40" cy="50" rx="30" ry="10" fill="currentColor" />
            <circle cx="40" cy="30" r="20" fill="currentColor" />
            <polygon points="25,15 30,30 20,28" fill="currentColor" />
            <polygon points="55,15 50,30 60,28" fill="currentColor" />
            <ellipse cx="33" cy="28" rx="3" ry="4" fill="var(--surface)" />
            <ellipse cx="47" cy="28" rx="3" ry="4" fill="var(--surface)" />
            <ellipse cx="40" cy="36" rx="4" ry="3" fill="var(--surface)" />
          </svg>
        </div>

        <div className="cd-scene-label-top">结果</div>
        <StepDots step={2} total={4} />
      </div>
    );
  }

  // ── Step 3: Hook reveal
  return (
    <div className="cd-scene cd-scene-dark">
      <div className="cd-final-layout">
        {/* large tomato behind */}
        <svg className="cd-tomato-bg" viewBox="0 0 480 480">
          <ellipse cx="240" cy="260" rx="200" ry="190" fill="white" />
          <path d="M240 70 C240 70 200 30 160 50 C120 70 120 120 160 140 L240 140 Z" fill="white" />
        </svg>

        <div className="cd-hook-content">
          <div className="cd-strike-wrap">
            <span className="cd-strike-text">不是你懒</span>
          </div>
          <h1 className="cd-hook-big">是你没用对方法</h1>
        </div>

        <div className="cd-bottom-bar" />
      </div>
      <StepDots step={3} total={4} />
    </div>
  );
}

function StepDots({ step, total }: { step: number; total: number }) {
  return (
    <div className="cd-step-dots">
      {Array.from({ length: total }, (_, i) => (
        <div
          key={i}
          className={`cd-dot ${i === step ? "cd-dot-active" : ""}`}
        />
      ))}
    </div>
  );
}
