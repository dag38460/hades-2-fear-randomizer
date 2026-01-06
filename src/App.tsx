import { useState, useEffect } from "react";
import { FearSetting, fearSettings } from "./data/fearSettings";
import { calculateTotalFear } from "./utils/fear";
import "./App.css";

type FearLevels = Record<string, number>;
const FINE_TUNE_THRESHOLD = 3;
const MAX_FINE_JUMP = 2;
const INITIAL_FEAR = 8;

export default function App() {
  const initialLevels: FearLevels = Object.fromEntries(
    fearSettings.map(setting => [setting.id, 0])
  );

  // State: store LEVELS (not fear points)
  const [levels, setLevels] = useState<FearLevels>(() =>
    Object.fromEntries(
      fearSettings.map(setting => [setting.id, 0])
    )
  );
  const [locked, setLocked] = useState<Record<string, boolean>>({});
  const [targetFear, setTargetFear] = useState<number>(INITIAL_FEAR);
  const [targetFearInput, setTargetFearInput] = useState<string>(INITIAL_FEAR.toString());
  
  const minPossibleFear = fearSettings.reduce((sum, setting) => {
    if (locked[setting.id]) {
      return sum + setting.levels[levels[setting.id]];
    }

    return sum + setting.levels[0];
  }, 0);
  const maxPossibleFear = fearSettings.reduce((sum, setting) => {
    if (locked[setting.id]) {
      return sum + setting.levels[levels[setting.id]];
    }

    return sum + setting.levels[setting.levels.length - 1];
  }, 0);
  const [tolerance, setTolerance] = useState<number | null>(null);

  useEffect(() => {
    setTargetFear(prev =>
      Math.min(maxPossibleFear, Math.max(minPossibleFear, prev))
    );

    setTargetFearInput(prev =>
      String(
        Math.min(
          maxPossibleFear,
          Math.max(minPossibleFear, Number(prev) || minPossibleFear)
        )
      )
    );
  }, [locked, levels, minPossibleFear, maxPossibleFear]);

  function randomStart(): FearLevels {
    const next: FearLevels = {};

    fearSettings.forEach(setting => {
      if (locked[setting.id]) {
        next[setting.id] = levels[setting.id];
      } else {
        const max = setting.levels.length - 1;
        next[setting.id] = Math.floor(Math.random() * (max + 1));
      }
    });

    return next;
  }

  function improveOnce(current: FearLevels): FearLevels | null {
    const currentTotal = calculateTotalFear(fearSettings, current);
    const currentDelta = Math.abs(currentTotal - targetFear);
    const fineTuning = currentDelta <= FINE_TUNE_THRESHOLD;

    let bestCandidate: FearLevels | null = null;
    let bestDelta = currentDelta;

    for (const setting of fearSettings) {
      if (locked[setting.id]) continue;

      const level = current[setting.id];

      for (const nextLevel of [level - 1, level + 1]) {
        if (
          nextLevel < 0 ||
          nextLevel >= setting.levels.length
        ) {
          continue;
        }

        const fearJump = Math.abs(
          setting.levels[nextLevel] -
          setting.levels[level]
        );

        // Phase 2: ignore big jumps
        if (fineTuning && fearJump > MAX_FINE_JUMP) {
          continue;
        }

        const candidate = {
          ...current,
          [setting.id]: nextLevel,
        };

        const total = calculateTotalFear(
          fearSettings,
          candidate
        );
        const delta = Math.abs(total - targetFear);

        if (delta < bestDelta) {
          bestDelta = delta;
          bestCandidate = candidate;
        }
      }
    }

    return bestCandidate;
  }

  function randomizeToTargetSmart() {
    let current = randomStart();
    let total = calculateTotalFear(fearSettings, current);

    const isAcceptable = (delta: number) =>
      tolerance === null || tolerance === 0
        ? delta === 0
        : delta <= tolerance;

    let delta = Math.abs(total - targetFear);

    const MAX_STEPS = 100;

    for (let i = 0; i < MAX_STEPS; i++) {
      if (isAcceptable(delta)) {
        setLevels(current);
        return;
      }

      const improved = improveOnce(current);
      if (!improved) break;

      current = improved;
      total = calculateTotalFear(fearSettings, current);
      delta = Math.abs(total - targetFear);
    }

    setLevels(current);
  }

  function randomizeBase() {
    const next: FearLevels = {};

    for (const setting of fearSettings) {
      if (locked[setting.id]) {
        next[setting.id] = levels[setting.id];
        continue;
      }

      const maxLevel = setting.levels.length - 1;
      next[setting.id] = Math.floor(
        Math.random() * (maxLevel + 1)
      );
    }

    setLevels(next);
  }

  const totalFear = calculateTotalFear(fearSettings, levels);

  function resetAll() {
    setLevels(initialLevels);
    setLocked({});
    setTargetFear(0);
    setTolerance(null); // or your default, e.g. 1
    setTargetFearInput("0");
  }

  function getFearDescriptionParts(
    setting: FearSetting,
    levelIndex: number
  ) {
    if (!setting.levelInsertions) {
      return { before: setting.baseTemplate, value: "" };
    }

    const insertion = setting.levelInsertions[levelIndex] ?? "";

    if (!setting.baseTemplate.includes("{value}")) {
      return {
        before: setting.baseTemplate,
        value: insertion
      };
    }

    const [before, after] = setting.baseTemplate.split("{value}");
    return { before, value: insertion, after };
  }

  return (
    <div style={{ padding: 24 }}>
      <h1 className="primary">Hades II – Fear Randomizer</h1>

      <div style={{ marginBottom: 12 }}>
        <div style={{ marginBottom: 16 }}>
        <label className="tertiary" style={{ display: "block", marginBottom: 4 }}>
          Target Fear
        </label>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <input
            type="range"
            min={minPossibleFear}
            max={maxPossibleFear}
            step={1}
            value={targetFear}
            onChange={e => {
              const value = Number(e.target.value);
              setTargetFear(value);
              setTargetFearInput(String(value));
            }}
            style={{ width: 300 }}
          />

          <input
            type="number"
            min={minPossibleFear}
            max={maxPossibleFear}
            value={targetFearInput}
            onChange={e => {
              const value = e.target.value;
              setTargetFearInput(value);

              if (value === "") return;

              const num = Number(value);
              if (!Number.isNaN(num)) {
                setTargetFear(
                  Math.min(maxPossibleFear, Math.max(0, num))
                );
              }
            }}
            style={{ width: 80 }}
          />
        </div>
      </div>

        <label className="tertiary" style={{ marginLeft: 12 }}>
          Tolerance:&nbsp;
          <input
            type="number"
            min={0}
            value={tolerance ?? ""}
            placeholder="Exact"
            onChange={e =>
              setTolerance(
                e.target.value === "" ? null : Number(e.target.value)
              )
            }
            style={{ width: 60 }}
          />
        </label>
      </div>

      <button onClick={randomizeToTargetSmart} disabled={targetFear === 0}>
        Randomize Fear to Target
      </button>
      <button onClick={randomizeBase} style={{ marginLeft: 8 }}>
        Randomize Fear
      </button>
      <button onClick={resetAll} style={{ marginLeft: 8 }}>
        Reset
      </button>

      <h2 className="secondary">Total Fear: {totalFear}</h2>

      <ul>
        {fearSettings.map(setting => {
          const level = levels[setting.id];
          const fearValue = setting.levels[level];
          const maxLevel = setting.levels.length - 1;
          const isLocked = !!locked[setting.id];
          const parts = getFearDescriptionParts(setting, level);

          return (
            <li className="hades-green" key={setting.id} style={{ marginBottom: 12 }}>
              <div>
                <label className="tertiary" style={{ marginRight: 8 }}>
                  <input
                    type="checkbox"
                    checked={isLocked}
                    onChange={() =>
                      setLocked(prev => ({
                        ...prev,
                        [setting.id]: !isLocked,
                      }))
                    }
                  />
                  Lock
                </label>

                <strong className="secondary">{setting.name}</strong>
              </div>

              <div>
                <input
                  type="range"
                  min={0}
                  max={maxLevel}
                  step={1}
                  value={level}
                  disabled={isLocked}
                  onChange={e =>
                    setLevels(prev => ({
                      ...prev,
                      [setting.id]: Number(e.target.value),
                    }))
                  }
                />

                <span className="tertiary" style={{ marginLeft: 8 }}>
                  Level {level} → {fearValue} Fear
                </span>

                <div className="fear-description">
                  {parts.before}
                  {parts.value && <span className="fear-value">{parts.value}</span>}
                  {parts.after}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

