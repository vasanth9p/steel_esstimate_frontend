"use client";

import { Bot, Sparkles } from "lucide-react";
import type { GenieInsightParagraph } from "@/types/config-pipeline";

interface GenieInsightsTerminalProps {
  insights: GenieInsightParagraph[];
}

export function GenieInsightsTerminal({ insights }: GenieInsightsTerminalProps) {
  return (
    <section
      className="genie-terminal"
      aria-label="Genie Insights generative feedback monitor"
    >
      <header className="genie-terminal__header">
        <div className="genie-terminal__icon">
          <Bot className="h-5 w-5" style={{ color: "#ffffff" }} />
        </div>
        <div style={{ minWidth: 0, flex: 1 }}>
          <p
            className="genie-terminal__kicker"
            style={{ display: "flex", alignItems: "center", gap: "0.375rem" }}
          >
            <Sparkles className="h-3 w-3" />
            Genie Insights
          </p>
          <h2 className="genie-terminal__title">
            Generative Feedback Monitor Terminal
          </h2>
        </div>
        <span className="genie-terminal__badge">Live</span>
      </header>

      <div className="genie-terminal__body scrollbar-thin">
        <div className="genie-terminal__cards">
          {insights.map((insight, index) => (
            <article key={insight.id} className="genie-insight-card">
              <div className="genie-insight-card__meta">
                <span className="genie-insight-card__label">
                  Diagnostic {index + 1}
                </span>
                <span className="genie-insight-card__source">
                  {insight.source}
                </span>
              </div>
              <p className="genie-insight-card__text">{insight.text}</p>
              {insight.confidence != null && (
                <div className="genie-confidence">
                  <div className="genie-confidence__row">
                    <span>Model confidence</span>
                    <span style={{ fontWeight: 500, color: "#6d28d9" }}>
                      {Math.round(insight.confidence * 100)}%
                    </span>
                  </div>
                  <div className="genie-confidence__bar">
                    <div
                      className="genie-confidence__fill"
                      style={{ width: `${insight.confidence * 100}%` }}
                    />
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>

      <footer className="genie-terminal__footer">
        Multi-modal document intelligence · Logic Core Engineering pipeline
      </footer>
    </section>
  );
}
