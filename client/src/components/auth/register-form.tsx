"use client";

import { useState } from "react";
import Link from "next/link";
import { PasswordInput } from "./password-input";

type FormErrors = {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  phone?: string;
};

export function RegisterForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = () => {
    const newErrors: FormErrors = {};
    const passwordErrors: string[] = [];

// Name validation
if (!name.trim()) {
  newErrors.name = "Full name is required.";
} else if (name.trim().length < 2) {
  newErrors.name = "Name must contain at least 2 characters.";
}

// Email validation
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!email.trim()) {
  newErrors.email = "Email address is required.";
} else if (!emailRegex.test(email.trim())) {
  newErrors.email = "Please enter a valid email address.";
}

    // Password length
    if (password.length < 8) {
      passwordErrors.push("At least 8 characters required.");
    }

    // Uppercase letter
    if (!/[A-Z]/.test(password)) {
      passwordErrors.push("At least one uppercase letter required.");
    }

    // Number
    if (!/[0-9]/.test(password)) {
      passwordErrors.push("At least one number required.");
    }

    if (passwordErrors.length > 0) {
      newErrors.password = passwordErrors.join(" ");
    }

    // Confirm password
    if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    // Indian mobile number
    const phoneRegex = /^[6-9][0-9]{9}$/;
    const cleanPhone = phone.trim();

    if (!phoneRegex.test(cleanPhone)) {
      newErrors.phone =
        "Please enter a valid 10-digit Indian mobile number.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
  e.preventDefault();

  const isValid = validateForm();

  if (!isValid) {
    return;
  }

};

  return (
    <>
      {/* Heading */}
      <div className="mb-8">
        <p className="mb-3 text-sm font-semibold text-primary">
          GET STARTED
        </p>

        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Create your account
        </h1>

        <p className="mt-3 text-sm leading-6 text-secondary">
          Set up your account and bring your team together.
        </p>
      </div>

    {/* Registration Form */}
    <form
        method="POST"
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5"
    >
        {/* Full Name */}
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-medium">
            Full name
          </label>

          <input
            id="name"
            name="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your full name"
            autoComplete="name"
            required
            className="w-full rounded-xl border border-border bg-surface px-4 py-3.5 text-sm outline-none transition placeholder:text-secondary/60 focus:border-primary focus:ring-4 focus:ring-primary/10"
          />

          {errors.name && (
            <p className="mt-2 text-sm text-danger">
               {errors.name}
            </p>
    )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium">
            Email address
          </label>

          <input
            id="email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            autoComplete="email"
            className="w-full rounded-xl border border-border bg-surface px-4 py-3.5 text-sm outline-none transition placeholder:text-secondary/60 focus:border-primary focus:ring-4 focus:ring-primary/10"
          />
          {errors.email && (
            <p className="mt-2 text-sm text-danger">
              {errors.email}
            </p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="phone" className="mb-2 block text-sm font-medium">
            Phone number
          </label>

          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            maxLength={10}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Enter your 10-digit mobile number"
            autoComplete="tel"
            className="w-full rounded-xl border border-border bg-surface px-4 py-3.5 text-sm outline-none transition placeholder:text-secondary/60 focus:border-primary focus:ring-4 focus:ring-primary/10"
          />

          {errors.phone && (
            <p className="mt-2 text-sm text-danger">
              {errors.phone}
            </p>
          )}
        </div>

        {/* Password */}
        <div>
          <PasswordInput
            id="password"
            name="password"
            label="Password"
            value={password}
            onChange={setPassword}
            placeholder="Create a password"
            autoComplete="new-password"
            required
          />

          {errors.password && (
            <p className="mt-2 text-sm text-danger">
              {errors.password}
            </p>
          )}
        </div>

        {/* Confirm Password */}
        <div>
          <PasswordInput
            id="confirmPassword"
            name="confirmPassword"
            label="Confirm password"
            value={confirmPassword}
            onChange={setConfirmPassword}
            placeholder="Re-enter your password"
            autoComplete="new-password"
            required
          />

          {errors.confirmPassword && (
            <p className="mt-2 text-sm text-danger">
              {errors.confirmPassword}
            </p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full rounded-xl bg-primary px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:bg-primary-hover hover:shadow-primary/30"
        >
          Create your account
        </button>
      </form>

      {/* Login Link */}
      <p className="mt-8 text-center text-sm text-secondary">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-primary hover:underline"
        >
          Sign in
        </Link>
      </p>

      <p className="mt-8 text-center text-xs text-secondary">
        By creating an account, you can start managing your team in one place.
      </p>
    </>
  );
}