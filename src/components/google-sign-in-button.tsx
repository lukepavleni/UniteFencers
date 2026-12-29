"use client";

import { useRouter } from "next/navigation";
import Script from "next/script";
import { useEffect, useRef, useState, useTransition } from "react";
import { openGoogle } from "~/app/auth/google";
import { Button } from "~/components/ui/button";
import { env } from "~/env";
import { afterAuth } from "~/lib/opportunity-return";
import { createClient } from "~/lib/supabase/client";

interface GoogleCredentialResponse {
  credential: string;
}

interface GoogleAccountsId {
  initialize: (config: {
    client_id: string;
    callback: (response: GoogleCredentialResponse) => void;
  }) => void;
  renderButton: (
    parent: HTMLElement,
    options: {
      type: "standard";
      theme: "outline";
      size: "large";
      width: number;
      text: "signin_with" | "signup_with";
    },
  ) => void;
}

declare global {
  interface Window {
    google?: { accounts: { id: GoogleAccountsId } };
  }
}

export function GoogleSignInButton({
  opportunity,
  text = "signin_with",
}: {
  opportunity?: string;
  text?: "signin_with" | "signup_with";
}) {
  const buttonRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  const [pending, startTransition] = useTransition();
  const [fallback, setFallback] = useState(false);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.location.hostname.endsWith(".vercel.app")) {
      setFallback(true);
      return;
    }
    setReady(true);
    const container = buttonRef.current;
    if (!container) return;
    const timer = window.setTimeout(() => setFallback(true), 6000);
    const observer = new ResizeObserver(() => {
      if (container.offsetHeight < 24 || !container.querySelector("iframe")) return;
      window.clearTimeout(timer);
      setVisible(true);
      observer.disconnect();
    });
    observer.observe(container);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  if (fallback) {
    return (
      <div className="flex flex-col gap-2">
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        <Button
          type="button"
          variant="outline"
          disabled={pending}
          onClick={() => startTransition(() => openGoogle(opportunity))}
        >
          {pending ? "Opening Google…" : text === "signup_with" ? "Sign up with Google" : "Sign in with Google"}
        </Button>
      </div>
    );
  }

  function handleScriptLoad() {
    if (!buttonRef.current || !window.google) return;

    const supabase = createClient();

    window.google.accounts.id.initialize({
      client_id: env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
      callback: async (response) => {
        const { error: signInError } = await supabase.auth.signInWithIdToken({
          provider: "google",
          token: response.credential,
        });

        if (signInError) {
          setError("Google sign-in didn’t finish. Try again using the button below.");
          setFallback(true);
          return;
        }

        router.push(afterAuth(opportunity));
        router.refresh();
      },
    });

    window.google.accounts.id.renderButton(buttonRef.current, {
      type: "standard",
      theme: "outline",
      size: "large",
      width: buttonRef.current.offsetWidth || 320,
      text,
    });
  }

  return (
    <div className="relative flex min-h-10 w-full items-center justify-center">
      {!visible && (
        <span role="status" className="pointer-events-none absolute text-sm text-muted-foreground">
          Loading Google…
        </span>
      )}
      {ready && <Script
        src="https://accounts.google.com/gsi/client"
        strategy="afterInteractive"
        onReady={handleScriptLoad}
        onError={() => setFallback(true)}
      />}
      <div ref={buttonRef} className="flex w-full justify-center" />
    </div>
  );
}
