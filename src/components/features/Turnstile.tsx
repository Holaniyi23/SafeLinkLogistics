import { useEffect, useRef } from "react";

export function Turnstile({ siteKey, onVerify }: { siteKey: string; onVerify: (token: string) => void }) {
  const widgetRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<number | null>(null);

  useEffect(() => {
    const scriptId = "turnstile-sdk";
    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.src = `https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit`;
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }

    const renderWidget = () => {
      const win = window as { turnstile?: { render: (el: HTMLElement, opts: Record<string, unknown>) => number; reset: (id: number) => void } };
      if (!win.turnstile) return;
      if (widgetRef.current && widgetIdRef.current === null) {
        widgetIdRef.current = win.turnstile.render(widgetRef.current!, {
          sitekey: siteKey,
          size: "invisible",
          callback: (t: string) => {
            onVerify(t);
          },
          "error-callback": () => {
            win.turnstile.reset(widgetIdRef.current!);
          },
          "expired-callback": () => {
            win.turnstile.reset(widgetIdRef.current!);
          },
        });
      }
    };

    const timer = setTimeout(renderWidget, 500);
    return () => clearTimeout(timer);
  }, [siteKey, onVerify]);

  return <div className="turnstile-wrapper" ref={widgetRef} />;
}
