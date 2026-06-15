"use client";

import { Cog, Save } from "lucide-react";
import { useState } from "react";
import {
  BEAM_REACTION_OPTIONS,
  DESIGN_METHOD_OPTIONS,
} from "@/lib/config-pipeline/constants";
import { MOCK_GENIE_INSIGHTS } from "@/lib/config-pipeline/mock-data";
import type {
  BeamReactionMethod,
  ConfigPipelineState,
  DesignMethod,
} from "@/types/config-pipeline";
import { GenieInsightsTerminal } from "./GenieInsightsTerminal";
import { RadioOptionMatrix } from "./RadioOptionMatrix";

const DEFAULT_STATE: ConfigPipelineState = {
  designMethod: "asd",
  beamReactionMethod: "plan-auto",
};

interface ConfigPipelineViewProps {
  embedded?: boolean;
}

export function ConfigPipelineView({ embedded = false }: ConfigPipelineViewProps) {
  const [config, setConfig] = useState<ConfigPipelineState>(DEFAULT_STATE);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className={embedded ? "configure-workspace configure-workspace--embedded" : "configure-workspace"}>
      <div className="configure-top">
        <div className="configure-title-row">
          <div className="configure-icon">
            <Cog className="h-5 w-5" />
          </div>
          <div>
            <h1 className="configure-title">Configuration Processing Pipeline</h1>
            <p className="configure-subtitle">
              Balance AI diagnostic feedback with discrete structural parameter
              inputs
            </p>
          </div>
        </div>
        <button type="button" onClick={handleSave} className="configure-save-btn">
          <Save className="h-4 w-4" />
          {saved ? "Saved" : "Apply configuration"}
        </button>
      </div>

      <div className="configure-grid">
        <GenieInsightsTerminal insights={MOCK_GENIE_INSIGHTS} />

        <div className="configure-params">
          <section className="configure-panel">
            <header className="configure-panel-header">
              <p className="configure-panel-kicker">Discrete parameters</p>
              <h2 className="configure-panel-title">
                Core Connection Strategy Selection Parameters
              </h2>
              <p className="configure-panel-desc">
                Structural connection design criteria aligned with system
                preferences
              </p>
            </header>
            <RadioOptionMatrix<DesignMethod>
              name="design-method"
              options={DESIGN_METHOD_OPTIONS}
              value={config.designMethod}
              onChange={(designMethod) =>
                setConfig((prev) => ({ ...prev, designMethod }))
              }
            />
          </section>

          <section className="configure-panel">
            <header className="configure-panel-header">
              <p className="configure-panel-kicker">Analytical parsing</p>
              <h2 className="configure-panel-title">
                Beam End Reaction Analytical Parsing Methods
              </h2>
              <p className="configure-panel-desc">
                Automated calculation logic when scanning engineering drawing
                sheet sets
              </p>
            </header>
            <RadioOptionMatrix<BeamReactionMethod>
              name="beam-reaction-method"
              options={BEAM_REACTION_OPTIONS}
              value={config.beamReactionMethod}
              onChange={(beamReactionMethod) =>
                setConfig((prev) => ({ ...prev, beamReactionMethod }))
              }
              accent="steel"
            />
          </section>
        </div>
      </div>
    </div>
  );
}
