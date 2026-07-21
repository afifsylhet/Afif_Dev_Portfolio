"use client";



import { useEffect, useState } from "react";

import { signIn } from "next-auth/react";

import { useSearchParams } from "next/navigation";

import { loginErrorMessage, safeAuthCallback } from "@/lib/auth-env";



export function LoginForm({

  configReady = true,

  adminEmail = "",

}: {

  configReady?: boolean;

  adminEmail?: string;

}) {

  const searchParams = useSearchParams();

  const callbackUrl = safeAuthCallback(searchParams.get("from"));

  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);



  useEffect(() => {

    const message = loginErrorMessage(searchParams.get("error"));

    if (message) setError(message);

  }, [searchParams]);



  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {

    e.preventDefault();

    setError("");

    setLoading(true);



    const formData = new FormData(e.currentTarget);

    const email = String(formData.get("email") ?? "");

    const password = String(formData.get("password") ?? "");



    try {

      // Let NextAuth handle redirect + cookie write (more reliable than client navigation).

      await signIn("credentials", {

        email,

        password,

        callbackUrl,

        redirect: true,

      });

    } catch {

      setError("Network error while signing in. Please try again.");

      setLoading(false);

    }

  }



  return (

    <form className="mt-6 space-y-4" onSubmit={handleSubmit}>

      <div>

        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-fg">

          Email

        </label>

        <input

          id="email"

          type="email"

          name="email"

          required

          autoComplete="email"

          defaultValue={adminEmail}

          placeholder={adminEmail || "admin@example.com"}

          className="w-full rounded-xl border border-border bg-background/50 px-4 py-3 text-sm text-fg outline-none focus:border-accent"

        />

      </div>

      <div>

        <label

          htmlFor="password"

          className="mb-1.5 block text-sm font-medium text-fg"

        >

          Password

        </label>

        <input

          id="password"

          type="password"

          name="password"

          required

          autoComplete="current-password"

          placeholder="••••••••"

          className="w-full rounded-xl border border-border bg-background/50 px-4 py-3 text-sm text-fg outline-none focus:border-accent"

        />

      </div>



      {error && (

        <p className="rounded-lg border border-red-400/30 bg-red-400/10 px-3 py-2 text-sm text-red-400">

          {error}

        </p>

      )}



      <button

        type="submit"

        disabled={loading || !configReady}

        className="h-11 w-full rounded-full bg-accent text-sm font-medium text-white transition-all hover:brightness-110 disabled:opacity-60"

      >

        {loading ? "Signing in…" : configReady ? "Sign in" : "Configure password first"}

      </button>

    </form>

  );

}


