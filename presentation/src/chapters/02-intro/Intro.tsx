import { MaskReveal } from "../../components/MaskReveal";
import type { ChapterStepProps } from "../../registry/types";
import "./Intro.css";

/**
 * Chapter 2: intro — 介绍番茄工作法
 *
 * Visual concept:
 * - Step 0: Title reveal — "番茄工作法" large text
 * - Step 1: Francesco Cirillo — portrait silhouette + name + origin story
 * - Step 2: Tomato timer illustration
 * - Step 3: 25+5 rule cycle (4 pomodoros → long break)
 */
export default function IntroChapter({ step }: ChapterStepProps) {
  // Step 0: Title
  if (step === 0) {
    return (
      <div className="cd-scene cd-scene-dark">
        <div className="cd-title-layout">
          <MaskReveal show duration={600}>
            <div className="cd-eyebrow">今天说一个我用了三年的方法</div>
          </MaskReveal>
          <MaskReveal show duration={900} delay={300}>
            <h1 className="cd-main-title">番茄工作法</h1>
          </MaskReveal>
          <MaskReveal show duration={700} delay={700}>
            <div className="cd-title-rule" />
          </MaskReveal>
        </div>
        <StepDots step={0} total={4} />
      </div>
    );
  }

  // Step 1: Francesco Cirillo
  if (step === 1) {
    return (
      <div className="cd-scene cd-scene-light">
        <div className="cd-intro-layout">
          {/* portrait silhouette */}
          <div className="cd-portrait-wrap">
            <svg className="cd-portrait" viewBox="0 0 200 260" fill="none">
              {/* head */}
              <circle cx="100" cy="80" r="55" fill="var(--surface-3)" stroke="var(--rule)" strokeWidth="2"/>
              {/* body */}
              <ellipse cx="100" cy="220" rx="65" ry="50" fill="var(--surface-3)" stroke="var(--rule)" strokeWidth="2"/>
              {/* collar line */}
              <line x1="70" y1="170" x2="100" y2="195" stroke="var(--rule)" strokeWidth="2"/>
              <line x1="130" y1="170" x2="100" y2="195" stroke="var(--rule)" strokeWidth="2"/>
            </svg>
            {/* name tag */}
            <div className="cd-name-tag">
              <div className="cd-name-line" />
              <span className="cd-name-text">Francesco Cirillo</span>
            </div>
          </div>

          {/* info card */}
          <div className="cd-info-card">
            <div className="cd-info-row">
              <span className="cd-info-label">国籍</span>
              <span className="cd-info-value">意大利</span>
            </div>
            <div className="cd-info-row">
              <span className="cd-info-label">创立</span>
              <span className="cd-info-value">1980 年代末</span>
            </div>
            <div className="cd-info-row">
              <span className="cd-info-label">灵感</span>
              <span className="cd-info-value">厨房番茄定时器</span>
            </div>
          </div>
        </div>
        <StepDots step={1} total={4} />
      </div>
    );
  }

  // Step 2: Tomato timer
  if (step === 2) {
    return (
      <div className="cd-scene cd-scene-light">
        <div className="cd-timer-layout">
          {/* large tomato timer */}
          <div className="cd-tomato-wrap">
            <svg className="cd-tomato-svg" viewBox="0 0 320 360">
              {/* tomato body */}
              <ellipse cx="160" cy="210" rx="130" ry="120" fill="var(--accent)" opacity="0.9"/>
              {/* highlight */}
              <ellipse cx="110" cy="160" rx="30" ry="20" fill="white" opacity="0.15"/>
              {/* stem */}
              <path d="M160 90 C160 90 120 50 90 65 C60 80 65 130 100 145 L160 145 Z" fill="var(--text-2)"/>
              {/* leaf */}
              <path d="M160 90 C160 90 200 50 230 65 C260 80 255 130 220 145 L160 145 Z" fill="var(--text-2)"/>
              {/* clock face on tomato */}
              <circle cx="160" cy="200" r="60" fill="var(--surface-2)" stroke="var(--rule)" strokeWidth="2"/>
              <text x="160" y="175" textAnchor="middle" fontFamily="var(--font-display-en)" fontSize="14" fill="var(--text-mute)">POMODORO</text>
              <text x="160" y="218" textAnchor="middle" fontFamily="var(--font-display-en)" fontStyle="italic" fontSize="36" fill="var(--text)">25</text>
              <text x="160" y="238" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="11" fill="var(--text-mute)">MINUTES</text>
              {/* clock hands */}
              <line x1="160" y1="200" x2="160" y2="162" stroke="var(--text)" strokeWidth="3" strokeLinecap="round"/>
              <line x1="160" y1="200" x2="188" y2="200" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round"/>
              <circle cx="160" cy="200" r="5" fill="var(--accent)"/>
            </svg>
          </div>

          {/* label */}
          <div className="cd-timer-label">
            <div className="cd-label-rule" />
            <span className="cd-label-text">Pomodoro = 意大利语"番茄"</span>
          </div>
        </div>
        <StepDots step={2} total={4} />
      </div>
    );
  }

  // Step 3: 25+5 cycle
  return (
    <div className="cd-scene cd-scene-dark">
      <div className="cd-cycle-layout">
        <div className="cd-cycle-title">核心规则</div>
        <div className="cd-cycle-track">
          {[0,1,2,3].map(i => (
            <div key={i} className="cd-pomo-block">
              <div className="cd-pomo-circle">
                <svg viewBox="0 0 60 60">
                  <circle cx="30" cy="30" r="26" fill="none" stroke="var(--accent)" strokeWidth="3"/>
                  <text x="30" y="36" textAnchor="middle" fontFamily="var(--font-display-en)" fontStyle="italic" fontSize="20" fill="var(--surface)">25</text>
                </svg>
              </div>
              <div className="cd-pomo-label">{i === 3 ? "长休" : "工作"}</div>
              {i < 3 && <div className="cd-arrow-right">→</div>}
            </div>
          ))}
        </div>
        <div className="cd-break-label">
          <span className="cd-break-num">5</span>
          <span className="cd-break-unit">分钟休息</span>
        </div>
        <div className="cd-long-break">
          <span className="cd-long-num">15~30</span>
          <span className="cd-long-unit">分钟后长休息</span>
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
