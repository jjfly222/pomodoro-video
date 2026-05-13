import type { ChapterStepProps } from "../../registry/types";
import "./Howto.css";

/**
 * Chapter 4: howto — 怎么开始
 * Visual: The three tools + 4-step process with icons
 */
export default function HowtoChapter({ step }: ChapterStepProps) {
  // Step 0: Three tools
  if (step === 0) {
    return (
      <div className="cd-scene cd-scene-light">
        <div className="cd-tools-layout">
          <div className="cd-tools-header">只需要三样东西</div>
          <div className="cd-tools-row">
            {[
              { icon: "timer", label: "计时器", sub: "25分钟" },
              { icon: "list", label: "待办清单", sub: "今天的事" },
              { icon: "chart", label: "记录表", sub: "追踪进度" },
            ].map((tool, i) => (
              <div key={tool.icon} className="cd-tool-card" style={{ animationDelay: `${300 + i * 200}ms` }}>
                <div className="cd-tool-icon">
                  {tool.icon === "timer" && (
                    <svg viewBox="0 0 64 64" fill="none">
                      <circle cx="32" cy="36" r="22" stroke="var(--accent)" strokeWidth="3"/>
                      <line x1="32" y1="36" x2="32" y2="22" stroke="var(--text)" strokeWidth="3" strokeLinecap="round"/>
                      <line x1="32" y1="36" x2="42" y2="36" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round"/>
                      <rect x="28" y="8" width="8" height="6" rx="2" fill="var(--text)"/>
                    </svg>
                  )}
                  {tool.icon === "list" && (
                    <svg viewBox="0 0 64 64" fill="none">
                      <rect x="12" y="12" width="40" height="40" rx="4" stroke="var(--accent)" strokeWidth="3"/>
                      <line x1="22" y1="26" x2="42" y2="26" stroke="var(--text)" strokeWidth="2" strokeLinecap="round"/>
                      <line x1="22" y1="34" x2="42" y2="34" stroke="var(--text)" strokeWidth="2" strokeLinecap="round"/>
                      <line x1="22" y1="42" x2="36" y2="42" stroke="var(--text)" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  )}
                  {tool.icon === "chart" && (
                    <svg viewBox="0 0 64 64" fill="none">
                      <rect x="12" y="28" width="10" height="20" rx="2" fill="var(--accent)" opacity="0.7"/>
                      <rect x="27" y="18" width="10" height="30" rx="2" fill="var(--accent)" opacity="0.85"/>
                      <rect x="42" y="10" width="10" height="38" rx="2" fill="var(--accent)"/>
                      <line x1="10" y1="52" x2="54" y2="52" stroke="var(--rule)" strokeWidth="2"/>
                    </svg>
                  )}
                </div>
                <div className="cd-tool-label">{tool.label}</div>
                <div className="cd-tool-sub">{tool.sub}</div>
              </div>
            ))}
          </div>
        </div>
        <StepDots step={0} total={6} />
      </div>
    );
  }

  // Step 1: Step 1 — write it down
  if (step === 1) {
    return (
      <div className="cd-scene cd-scene-dark">
        <div className="cd-step-layout">
          <div className="cd-step-badge">第一步</div>
          <div className="cd-step-content">
            <div className="cd-step-title">把今天要做的事全写下来</div>
            <div className="cd-step-sub">不用排序，就摊开</div>
          </div>
          {/* illustration: paper with lines */}
          <div className="cd-paper-illust">
            <svg viewBox="0 0 200 260" fill="none">
              <rect x="20" y="20" width="160" height="220" rx="6" fill="var(--surface)" stroke="var(--rule)" strokeWidth="2"/>
              {[0,1,2,3,4,5].map(i => (
                <line key={i} x1="40" y1={60 + i * 32} x2="160" y2={60 + i * 32} stroke="var(--rule)" strokeWidth="1.5" strokeDasharray={i === 3 ? "0" : "4,3"} opacity={i === 3 ? "0.3" : "0.5"}/>
              ))}
              <circle cx="52" cy={72 + 3 * 32} r="8" stroke="var(--accent)" strokeWidth="2"/>
              <line x1="46" y1={72 + 3 * 32} x2="58" y2={72 + 3 * 32} stroke="var(--accent)" strokeWidth="2"/>
              <line x1="52" y1={66 + 3 * 32} x2="52" y2={78 + 3 * 32} stroke="var(--accent)" strokeWidth="2"/>
            </svg>
          </div>
        </div>
        <StepDots step={1} total={6} />
      </div>
    );
  }

  // Step 2: Step 2 — start timer
  if (step === 2) {
    return (
      <div className="cd-scene cd-scene-light">
        <div className="cd-step-layout cd-step-light">
          <div className="cd-step-badge cd-badge-accent">第二步</div>
          <div className="cd-step-content">
            <div className="cd-step-title">选一件事，打开计时器，开始做</div>
          </div>
          {/* running timer illustration */}
          <div className="cd-timer-running">
            <svg viewBox="0 0 160 160">
              <circle cx="80" cy="80" r="65" fill="var(--surface-2)" stroke="var(--accent)" strokeWidth="4"/>
              <circle cx="80" cy="80" r="65" fill="none" stroke="var(--accent)" strokeWidth="4"
                strokeDasharray="408" strokeDashoffset="80"
                strokeLinecap="round"
                style={{ animation: "spin 4s linear infinite" }}/>
              <text x="80" y="72" textAnchor="middle" fontFamily="var(--font-display-en)" fontStyle="italic" fontSize="40" fill="var(--text)">25</text>
              <text x="80" y="96" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="12" fill="var(--text-mute)" letterSpacing="0.1em">MINUTES</text>
              <line x1="80" y1="80" x2="80" y2="40" stroke="var(--text)" strokeWidth="3" strokeLinecap="round"/>
              <line x1="80" y1="80" x2="105" y2="80" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round"/>
              <circle cx="80" cy="80" r="5" fill="var(--accent)"/>
            </svg>
            <style>{`@keyframes spin { to { stroke-dashoffset: 0; } }`}</style>
          </div>
        </div>
        <StepDots step={2} total={6} />
      </div>
    );
  }

  // Step 3: Interruption
  if (step === 3) {
    return (
      <div className="cd-scene cd-scene-dark">
        <div className="cd-break-layout">
          <div className="cd-break-title">中间被打断怎么办？</div>
          <div className="cd-break-badge">这个番茄废了</div>
          <div className="cd-break-arrow">↺</div>
          <div className="cd-break-cta">从头再来</div>
        </div>
        <StepDots step={3} total={6} />
      </div>
    );
  }

  // Step 4: Step 3 — break
  if (step === 4) {
    return (
      <div className="cd-scene cd-scene-light">
        <div className="cd-break-step-layout">
          <div className="cd-step-badge">第三步</div>
          <div className="cd-break-step-title">响铃了就停下，休息五分钟</div>
          <div className="cd-break-icons">
            {[
              { label: "站起来", icon: "stand" },
              { label: "倒杯水", icon: "water" },
              { label: "伸懒腰", icon: "stretch" },
              { label: "不要刷手机", icon: "phone", warning: true },
            ].map((item) => (
              <div key={item.icon} className={`cd-break-item ${item.warning ? "cd-break-warn" : ""}`}>
                <div className="cd-break-icon">
                  {item.icon === "stand" && (
                    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <circle cx="24" cy="10" r="6"/>
                      <line x1="24" y1="16" x2="24" y2="32"/>
                      <line x1="24" y1="22" x2="14" y2="28"/>
                      <line x1="24" y1="22" x2="34" y2="28"/>
                      <line x1="24" y1="32" x2="18" y2="44"/>
                      <line x1="24" y1="32" x2="30" y2="44"/>
                    </svg>
                  )}
                  {item.icon === "water" && (
                    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M16 8 L16 28 Q16 40 24 40 Q32 40 32 28 L32 8 Z"/>
                      <line x1="12" y1="8" x2="36" y2="8"/>
                    </svg>
                  )}
                  {item.icon === "stretch" && (
                    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <circle cx="24" cy="10" r="6"/>
                      <line x1="24" y1="16" x2="24" y2="30"/>
                      <line x1="8" y1="20" x2="40" y2="20"/>
                      <line x1="24" y1="30" x2="18" y2="44"/>
                      <line x1="24" y1="30" x2="30" y2="44"/>
                    </svg>
                  )}
                  {item.icon === "phone" && (
                    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <rect x="14" y="6" width="20" height="36" rx="4"/>
                      <line x1="18" y1="12" x2="30" y2="12"/>
                      <line x1="24" y1="38" x2="24" y2="42"/>
                      <line x1="20" y1="16" x2="20" y2="32" strokeWidth="3" stroke="var(--text-faint)"/>
                      <line x1="24" y1="16" x2="24" y2="32" strokeWidth="3" stroke="var(--text-faint)"/>
                      <line x1="28" y1="16" x2="28" y2="32" strokeWidth="3" stroke="var(--text-faint)"/>
                    </svg>
                  )}
                </div>
                <span className="cd-break-label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
        <StepDots step={4} total={6} />
      </div>
    );
  }

  // Step 5: Step 4 — long break
  return (
    <div className="cd-scene cd-scene-dark">
      <div className="cd-longbreak-layout">
        <div className="cd-step-badge">第四步</div>
        <div className="cd-longbreak-title">四个番茄之后</div>
        <div className="cd-longbreak-time">15~30 分钟</div>
        <div className="cd-longbreak-rule" />
        <div className="cd-longbreak-acts">
          <span className="cd-longbreak-act">处理消息</span>
          <span className="cd-longbreak-sep">/</span>
          <span className="cd-longbreak-act">放空</span>
        </div>
      </div>
      <StepDots step={5} total={6} />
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
