"use client";

import type { RadioOption } from "@/types/config-pipeline";

interface RadioOptionMatrixProps<T extends string> {
  name: string;
  options: RadioOption<T>[];
  value: T;
  onChange: (value: T) => void;
  accent?: "blue" | "steel";
}

export function RadioOptionMatrix<T extends string>({
  name,
  options,
  value,
  onChange,
  accent = "blue",
}: RadioOptionMatrixProps<T>) {
  return (
    <div className="radio-matrix" role="radiogroup" aria-label={name}>
      {options.map((option) => {
        const selected = value === option.value;
        const selectedClass =
          accent === "steel"
            ? "radio-option radio-option--selected radio-option--selected-steel"
            : "radio-option radio-option--selected";

        return (
          <label
            key={option.value}
            className={selected ? selectedClass : "radio-option"}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={selected}
              onChange={() => onChange(option.value)}
            />
            <span style={{ minWidth: 0, flex: 1 }}>
              <span className="radio-option__label">
                {option.label}
                {option.default && (
                  <span className="radio-option__badge">Default</span>
                )}
              </span>
              <span className="radio-option__desc">{option.description}</span>
            </span>
          </label>
        );
      })}
    </div>
  );
}
