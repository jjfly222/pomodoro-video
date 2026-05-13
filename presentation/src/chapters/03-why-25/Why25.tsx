import { MaskReveal } from "../../components/MaskReveal";
import type { ChapterStepProps } from "../../registry/types";
import "./Why25.css";

/**
 * Chapter 3: why-25 — 为什么是25分钟
 * Visual: Attention curve graph + active interruption concept
 */
export default function Why25Chapter({ step }: ChapterStepProps) {
  // Step 0: Question
  if (step === 0) {
    return (
      <div className="cd-scene cd-scene-dark">
        <div className="cd-center-layout">
          <MaskReveal show duration={800}>
            <h1 className="cd-question">为什么是25分钟？</h1>
          </MaskReveal>
        </div>
        <StepDots step={0} total={5} />
      </div>
    );
  }

  // Step 1: Attention curve
  if (step === 1) {
    return (
      <div className="cd-scene cd-scene-light">
        <div className="cd-graph-layout">
          <div className="cd-graph-title">注意力曲线</div>
          {/* SVG attention curve */}
          <svg className="cd-curve-svg" viewBox="0 0 600 300">
            {/* axes */}
            <line x1="60" y1="250" x2="580" y2="250" stroke="var(--rule)" strokeWidth="2"/>
            <line x1="60" y1="250" x2="60" y2="30" stroke="var(--rule)" strokeWidth="2"/>
            {/* y-axis labels */}
            <text x="50" y="50" textAnchor="end" fontFamily="var(--font-mono)" fontSize="10" fill="var(--text-mute)">100%</text>
            <text x="50" y="150" textAnchor="end" fontFamily="var(--font-mono)" fontSize="10" fill="var(--text-mute)">50%</text>
            <text x="50" y="255" textAnchor="end" fontFamily="var(--font-mono)" fontSize="10" fill="var(--text-mute)">0%</text>
            {/* x-axis labels */}
            <text x="100" y="270" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="var(--text-mute)">0m</text>
            <text x="220" y="270" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="var(--text-mute)">30m</text>
            <text x="340" y="270" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="var(--text-mute)">60m</text>
            <text x="460" y="270" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="var(--text-mute)">90m</text>
            <text x="570" y="270" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="var(--text-mute)">120m</text>
            {/* the attention curve — steep drop after 30min */}
            <path
              d="M60,50 C120,55 160,70 200,100 C240,140 260,160 300,200 C340,240 400,255 450,260 C500,265 540,268 580,270"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="8,4"
            />
            {/* 30min vertical marker */}
            <line x1="220" y1="40" x2="220" y2="250" stroke="var(--text-faint)" strokeWidth="1" strokeDasharray="4,4"/>
            <text x="220" y="38" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="var(--text-mute)">30min</text>
            {/* decline zone shading */}
            <rect x="200" y="40" width="380" height="210" fill="var(--accent)" opacity="0.04"/>
            {/* 25min window */}
            <rect x="60" y="40" width="135" height="210" fill="var(--accent)" opacity="0.08"/>
            <text x="127" y="290" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="11" fill="var(--accent)" fontWeight="600">黄金区间</text>
          </svg>
          {/* annotation */}
          <div className="cd-curve-note">你以为能连续专注三小时，其实半小时就开始走神。</div>
        </div>
        <StepDots step={1} total={5} />
      </div>
    );
  }

  // Step 2: Active interruption
  if (step === 2) {
    return (
      <div className="cd-scene cd-scene-dark">
        <div className="cd-interrupt-layout">
          <div className="cd-interrupt-title">主动打断</div>
          <div className="cd-timer-ring-wrap">
            <svg className="cd-ring-svg" viewBox="0 0 200 200">
              <circle cx="100" cy="100" r="80" fill="none" stroke="var(--surface)" strokeWidth="1" opacity="0.1"/>
              <circle cx="100" cy="100" r="80" fill="none" stroke="var(--accent)" strokeWidth="4"
                strokeDasharray="502" strokeDashoffset="200"
                strokeLinecap="round"/>
              {/* knife cut line */}
              <line x1="100" y1="20" x2="100" y2="180" stroke="var(--accent)" strokeWidth="3" strokeDasharray="6,4"/>
              <text x="100" y="195" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="var(--accent)" letterSpacing="0.1em">掐断</text>
            </svg>
            <div className="cd-interrupt-text">定时器帮你掐断</div>
          </div>
          <div className="cd-interrupt-sub">不是等大脑自己分心</div>
          <div className="cd-arrow-down">↓</div>
          <div className="cd-reset-text">重新启动</div>
        </div>
        <StepDots step={2} total={5} />
      </div>
    );
  }

  // Step 3: Golden zone
  if (step === 3) {
    return (
      <div className="cd-scene cd-scene-light">
        <div className="cd-zone-layout">
          <div className="cd-zone-num">25</div>
          <div className="cd-zone-label">分钟黄金区间</div>
          <div className="cd-zone-rule" />
          <div className="cd-zone-props">
            <div className="cd-zone-prop">
              <div className="cd-prop-icon">
                <svg viewBox="0 0 40 40" fill="none" stroke="var(--accent)" strokeWidth="2">
                  <circle cx="20" cy="20" r="16"/>
                  <polyline points="14,20 18,24 26,16"/>
                </svg>
              </div>
              <span className="cd-prop-text">够完成一个最小任务</span>
            </div>
            <div className="cd-zone-prop">
              <div className="cd-prop-icon">
                <svg viewBox="0 0 40 40" fill="none" stroke="var(--accent)" strokeWidth="2">
                  <path d="M20 8 C12 8 8 14 8 20 C8 28 14 32 20 32 C26 32 32 28 32 20 C32 14 28 8 20 8Z"/>
                </svg>
              </div>
              <span className="cd-prop-text">又短到不会让人抗拒</span>
            </div>
          </div>
        </div>
        <StepDots step={3} total={5} />
      </div>
    );
  }

  // Step 4: Summary
  return (
    <div className="cd-scene cd-scene-dark">
      <div className="cd-summary-layout">
        <div className="cd-summary-row">
          <div className="cd-sum-item">
            <div className="cd-sum-num">30</div>
            <div className="cd-sum-unit">分钟后走神</div>
          </div>
          <div className="cd-sum-divider">→</div>
          <div className="cd-sum-item">
            <div className="cd-sum-num">25</div>
            <div className="cd-sum-unit">分钟主动打断</div>
          </div>
          <div className="cd-sum-divider">→</div>
          <div className="cd-sum-item">
            <div className="cd-sum-num cd-accent">重新</div>
            <div className="cd-sum-unit">启动</div>
          </div>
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
