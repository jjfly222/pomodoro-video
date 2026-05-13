import { MaskReveal } from "../../components/MaskReveal";
import type { ChapterStepProps } from "../../registry/types";
import "./Traps.css";

/**
 * Chapter 5: traps — 三个坑
 * Visual: Three warning cards, each revealing a trap
 */
export default function TrapsChapter({ step }: ChapterStepProps) {
  // Step 0: Intro
  if (step === 0) {
    return (
      <div className="cd-scene cd-scene-dark">
        <div className="cd-intro-layout">
          <div className="cd-intro-icon">
            <svg viewBox="0 0 64 64" fill="none">
              <path d="M32 4 L60 56 L4 56 Z" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinejoin="round"/>
              <line x1="32" y1="24" x2="32" y2="38" stroke="var(--surface)" strokeWidth="3" strokeLinecap="round"/>
              <circle cx="32" cy="48" r="2" fill="var(--surface)"/>
            </svg>
          </div>
          <MaskReveal show duration={700}>
            <h1 className="cd-intro-title">三个坑</h1>
          </MaskReveal>
          <MaskReveal show duration={700} delay={300}>
            <div className="cd-intro-sub">我踩过，你避开</div>
          </MaskReveal>
        </div>
        <StepDots step={0} total={5} />
      </div>
    );
  }

  // Step 1: Trap 1
  if (step === 1) {
    return (
      <div className="cd-scene cd-scene-light">
        <div className="cd-trap-layout">
          <div className="cd-trap-num">01</div>
          <div className="cd-trap-card">
            <div className="cd-trap-card-header">
              <div className="cd-warning-icon">
                <svg viewBox="0 0 40 40" fill="none">
                  <path d="M20 4 L38 36 L2 36 Z" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinejoin="round"/>
                  <line x1="20" y1="16" x2="20" y2="24" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round"/>
                  <circle cx="20" cy="30" r="1.5" fill="var(--accent)"/>
                </svg>
              </div>
              <span className="cd-trap-label">坑一</span>
            </div>
            <div className="cd-trap-main">把做了很多事<br/>当成做完重要的事</div>
          </div>
          <div className="cd-trap-rule" />
          <div className="cd-trap-insight">
            <span className="cd-insight-key">番茄法不是让你忙</span>
            <span className="cd-insight-val">是让你专注</span>
          </div>
          <div className="cd-trap-highlight">选对事情比做完事情重要。</div>
        </div>
        <StepDots step={1} total={5} />
      </div>
    );
  }

  // Step 2: Trap 2
  if (step === 2) {
    return (
      <div className="cd-scene cd-scene-dark">
        <div className="cd-trap-layout cd-trap-dark">
          <div className="cd-trap-num">02</div>
          <div className="cd-trap-card cd-card-dark">
            <div className="cd-trap-card-header">
              <div className="cd-warning-icon">
                <svg viewBox="0 0 40 40" fill="none">
                  <path d="M20 4 L38 36 L2 36 Z" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinejoin="round"/>
                  <line x1="20" y1="16" x2="20" y2="24" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round"/>
                  <circle cx="20" cy="30" r="1.5" fill="var(--accent)"/>
                </svg>
              </div>
              <span className="cd-trap-label">坑二</span>
            </div>
            <div className="cd-trap-main">五分钟休息时<br/>刷手机</div>
          </div>
          <div className="cd-trap-flow">
            <div className="cd-flow-item">刷完一个</div>
            <div className="cd-flow-arrow">→</div>
            <div className="cd-flow-item">想刷下一个</div>
            <div className="cd-flow-arrow">→</div>
            <div className="cd-flow-item cd-flow-warn">时间没了</div>
          </div>
          <div className="cd-trap-highlight cd-highlight-warn">
            脑子也转不回来了。
          </div>
        </div>
        <StepDots step={2} total={5} />
      </div>
    );
  }

  // Step 3: Trap 3
  if (step === 3) {
    return (
      <div className="cd-scene cd-scene-light">
        <div className="cd-trap-layout">
          <div className="cd-trap-num">03</div>
          <div className="cd-trap-card">
            <div className="cd-trap-card-header">
              <div className="cd-warning-icon">
                <svg viewBox="0 0 40 40" fill="none">
                  <path d="M20 4 L38 36 L2 36 Z" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinejoin="round"/>
                  <line x1="20" y1="16" x2="20" y2="24" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round"/>
                  <circle cx="20" cy="30" r="1.5" fill="var(--accent)"/>
                </svg>
              </div>
              <span className="cd-trap-label">坑三</span>
            </div>
            <div className="cd-trap-main">不做记录</div>
          </div>
          <div className="cd-value-split">
            <div className="cd-value-pair">
              <div className="cd-value-icon">
                <svg viewBox="0 0 48 48" fill="none" stroke="var(--text-mute)" strokeWidth="2">
                  <circle cx="24" cy="24" r="18"/>
                  <polyline points="24,14 24,24 32,24"/>
                </svg>
              </div>
              <span className="cd-value-less">计时</span>
              <span className="cd-value-x">✗</span>
            </div>
            <div className="cd-value-vs">vs</div>
            <div className="cd-value-pair">
              <div className="cd-value-icon">
                <svg viewBox="0 0 48 48" fill="none" stroke="var(--accent)" strokeWidth="2.5">
                  <path d="M8 32 L16 22 L24 28 L32 16 L40 22"/>
                  <rect x="8" y="34" width="32" height="2" fill="var(--accent)"/>
                </svg>
              </div>
              <span className="cd-value-more">追踪</span>
              <span className="cd-value-check">✓</span>
            </div>
          </div>
          <div className="cd-trap-highlight">
            最有价值的不是计时，是追踪。
          </div>
        </div>
        <StepDots step={3} total={5} />
      </div>
    );
  }

  // Step 4: Discovery
  return (
    <div className="cd-scene cd-scene-dark">
      <div className="cd-disc-layout">
        <div className="cd-disc-title">一周下来你会发现</div>
        <div className="cd-disc-content">
          <div className="cd-disc-stat">真正高效的时段</div>
          <div className="cd-disc-arrow">→</div>
          <div className="cd-disc-realization">其实很固定。</div>
        </div>
        {/* simple bar chart */}
        <div className="cd-bar-chart">
          {["一","二","三","四","五","六","日"].map((d, i) => {
            const heights = [80, 30, 90, 20, 70, 10, 15];
            const isHigh = i === 0 || i === 2;
            return (
              <div key={d} className="cd-bar-col">
                <div
                  className={`cd-bar ${isHigh ? "cd-bar-high" : ""}`}
                  style={{ height: `${heights[i]}%` }}
                />
                <div className="cd-bar-label">{d}</div>
              </div>
            );
          })}
        </div>
      </div>
      <StepDots step={4} total={5} />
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
