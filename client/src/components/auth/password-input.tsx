"use client";

import { useState } from "react";

interface PasswordInputProps {
  id: string;
  name: string;
  label: string;
  placeholder?: string;
  autoComplete?: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
}

export function PasswordInput({
  id,
  name,
  label,
  placeholder = "Enter your password",
  autoComplete = "current-password",
  value,
  onChange,
  required = true,
}: PasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium"
      >
        {label}
      </label>

      <div className="relative">
        <input
          id={id}
          name={name}
          type={showPassword ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required={required}
          className="w-full rounded-xl border border-border bg-surface px-4 py-3.5 pr-20 text-sm outline-none transition placeholder:text-secondary/60 focus:border-primary focus:ring-4 focus:ring-primary/10"
        />

        <button
          type="button"
          onClick={() => setShowPassword((previous) => !previous)}
          aria-label={showPassword ? "Hide password" : "Show password"}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-secondary hover:text-foreground"
        >
          {showPassword ? "Hide" : "Show"}
        </button>
      </div>
    </div>
  );
}