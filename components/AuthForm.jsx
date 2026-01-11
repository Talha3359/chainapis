"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { loginSchema, signupSchema } from "@/lib/validators";
import { useLanguage } from "./LanguageProvider";

function getFirstError(err) {
  if (!err) return "";
  if (typeof err === "string") return err;
  if (Array.isArray(err) && err[0]) return err[0];
  return "";
}

export default function AuthForm({ mode }) {
  const router = useRouter();
  const search = useSearchParams();
  const nextPath = search.get("next") || "/dashboard";
  const { t } = useLanguage();

  const schema = useMemo(() => (mode === "signup" ? signupSchema : loginSchema), [mode]);

  const [values, setValues] = useState({ name: "", email: "", password: "" });
  const [touched, setTouched] = useState({ name: false, email: false, password: false });
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const data = mode === "signup" ? values : { email: values.email, password: values.password };
    const parsed = schema.safeParse(data);
    if (parsed.success) {
      setFieldErrors({});
      return;
    }
    setFieldErrors(parsed.error.flatten().fieldErrors);
  }, [values, schema, mode]);

  const canSubmit = useMemo(() => {
    const data = mode === "signup" ? values : { email: values.email, password: values.password };
    return schema.safeParse(data).success && !loading;
  }, [values, schema, mode, loading]);

  async function onSubmit(e) {
    e.preventDefault();
    setFormError("");

    const data = mode === "signup" ? values : { email: values.email, password: values.password };
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      setFieldErrors(parsed.error.flatten().fieldErrors);
      setTouched({ name: true, email: true, password: true });
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`/api/auth/${mode === "signup" ? "signup" : "login"}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const json = await res.json().catch(() => ({}));

      if (!res.ok) {
        if (json?.issues) {
          setFieldErrors(json.issues);
        }
        setFormError(json?.message || "Unable to continue");
        return;
      }

      router.replace(nextPath);
    } catch (err) {
      setFormError("Unable to continue");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
        <h1 className="text-2xl font-semibold tracking-tight text-white">
          {mode === "signup" ? t.auth.createAccount : t.auth.welcomeBack}
        </h1>
        <p className="mt-2 text-sm text-white/60">
          {mode === "signup"
            ? t.auth.signupDesc
            : t.auth.loginDesc}
        </p>

        <form className="mt-6 space-y-4" onSubmit={onSubmit}>
          {mode === "signup" && (
            <div>
              <label className="text-sm text-white/70">{t.auth.name}</label>
              <input
                className="mt-1 w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-white outline-none focus:border-white/30"
                value={values.name}
                onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
                onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                autoComplete="name"
              />
              {touched.name && getFirstError(fieldErrors.name) ? (
                <p className="mt-1 text-xs text-red-300">{getFirstError(fieldErrors.name)}</p>
              ) : null}
            </div>
          )}

          <div>
            <label className="text-sm text-white/70">{t.auth.email}</label>
            <input
              type="email"
              className="mt-1 w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-white outline-none focus:border-white/30"
              value={values.email}
              onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
              onBlur={() => setTouched((t) => ({ ...t, email: true }))}
              autoComplete="email"
            />
            {touched.email && getFirstError(fieldErrors.email) ? (
              <p className="mt-1 text-xs text-red-300">{getFirstError(fieldErrors.email)}</p>
            ) : null}
          </div>

          <div>
            <label className="text-sm text-white/70">{t.auth.password}</label>
            <input
              type="password"
              className="mt-1 w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-white outline-none focus:border-white/30"
              value={values.password}
              onChange={(e) => setValues((v) => ({ ...v, password: e.target.value }))}
              onBlur={() => setTouched((t) => ({ ...t, password: true }))}
              autoComplete={mode === "signup" ? "new-password" : "current-password"}
            />
            {touched.password && getFirstError(fieldErrors.password) ? (
              <p className="mt-1 text-xs text-red-300">{getFirstError(fieldErrors.password)}</p>
            ) : null}
          </div>

          {formError ? <p className="text-sm text-red-300">{formError}</p> : null}

          <button
            disabled={!canSubmit}
            className="w-full rounded-xl bg-white px-4 py-2 text-sm font-semibold text-black transition-opacity disabled:opacity-50"
            type="submit"
          >
            {loading ? "Please wait..." : mode === "signup" ? t.auth.createBtn : t.auth.loginBtn}
          </button>

          <div className="text-sm text-white/60">
            {mode === "signup" ? (
              <p>
                {t.auth.alreadyHaveAccount}{" "}
                <Link className="text-white underline" href="/login">
                  {t.auth.loginBtn}
                </Link>
              </p>
            ) : (
              <p>
                {t.auth.dontHaveAccount}{" "}
                <Link className="text-white underline" href="/signup">
                  {t.auth.createBtn}
                </Link>
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
