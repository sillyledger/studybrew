"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  PADDLE_JS_URL,
  PADDLE_PRICE_ONE_YEAR,
  PADDLE_PRICE_YEARLY,
  PADDLE_SUCCESS_URL,
} from "@/lib/paddle";

type PaddleEvent = { name?: string };
type PaddleGlobal = {
  Initialize: (opts: { token: string; eventCallback?: (e: PaddleEvent) => void }) => void;
  Checkout: {
    open: (opts: {
      items: { priceId: string; quantity: number }[];
      customData?: Record<string, string>;
      settings?: { displayMode?: "overlay"; successUrl?: string; theme?: "light" | "dark" };
    }) => void;
  };
};

declare global {
  interface Window {
    Paddle?: PaddleGlobal;
  }
}

type Status = "loading" | "choose" | "open" | "closed" | "error";

const BTN =
  "inline-flex w-full items-center justify-center rounded-[12px] border px-5 py-3.5 text-[0.92rem] font-semibold transition-[opacity,background-color]";
const BTN_PRIMARY = `${BTN} border-teal bg-teal text-teal-ink hover:opacity-90`;
const BTN_GHOST = `${BTN} border-line-strong text-text-primary hover:bg-panel-hover`;

let paddleReady: Promise<PaddleGlobal> | null = null;

/** Adds Paddle.js to the page once and initializes it (live environment). */
function loadPaddle(clientToken: string, onEvent: (e: PaddleEvent) => void): Promise<PaddleGlobal> {
  if (!paddleReady) {
    paddleReady = new Promise((resolve, reject) => {
      const init = () => {
        const paddle = window.Paddle;
        if (!paddle) return reject(new Error("Paddle.js did not load"));
        paddle.Initialize({ token: clientToken, eventCallback: onEvent });
        resolve(paddle);
      };
      if (window.Paddle) return init();
      const script = document.createElement("script");
      script.src = PADDLE_JS_URL;
      script.async = true;
      script.onload = init;
      script.onerror = () => {
        paddleReady = null;
        reject(new Error("Paddle.js did not load"));
      };
      document.head.appendChild(script);
    });
  }
  return paddleReady;
}

export default function CheckoutClient({
  token,
  clientToken,
  mainlandChina,
}: {
  token: string;
  clientToken: string;
  mainlandChina: boolean;
}) {
  const [status, setStatus] = useState<Status>("loading");
  const lastPrice = useRef(PADDLE_PRICE_YEARLY);
  const completed = useRef(false);

  const onEvent = useCallback((e: PaddleEvent) => {
    if (e.name === "checkout.completed") completed.current = true;
    if (e.name === "checkout.closed" && !completed.current) setStatus("closed");
  }, []);

  const open = useCallback(
    async (priceId: string) => {
      lastPrice.current = priceId;
      try {
        const paddle = await loadPaddle(clientToken, onEvent);
        setStatus("open");
        paddle.Checkout.open({
          items: [{ priceId, quantity: 1 }],
          customData: { app: "studybrew", checkout_token: token },
          settings: {
            displayMode: "overlay",
            successUrl: PADDLE_SUCCESS_URL,
            theme: window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light",
          },
        });
      } catch {
        setStatus("error");
      }
    },
    [clientToken, onEvent, token],
  );

  useEffect(() => {
    if (!clientToken) {
      setStatus("error");
      return;
    }
    if (mainlandChina) {
      setStatus("choose");
      // Load Paddle.js early so the checkout opens quickly on click.
      loadPaddle(clientToken, onEvent).catch(() => setStatus("error"));
    } else {
      open(PADDLE_PRICE_YEARLY);
    }
  }, [clientToken, mainlandChina, onEvent, open]);

  if (status === "closed") {
    return (
      <div className="mt-6">
        <h1 className="text-[clamp(1.8rem,4vw,2.4rem)] font-bold leading-[1.1]">Checkout closed</h1>
        <p className="mt-4 text-[1rem] leading-[1.6] text-text-muted">You haven't been charged.</p>
        <div className="mx-auto mt-8 flex max-w-[320px] flex-col gap-3">
          <button
            type="button"
            className={BTN_PRIMARY}
            onClick={() => (mainlandChina ? setStatus("choose") : open(lastPrice.current))}
          >
            Try again
          </button>
          <a href="/pricing" className="mt-2 font-medium text-[0.85rem] text-teal hover:underline">
            Back to pricing
          </a>
        </div>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="mt-6">
        <h1 className="text-[clamp(1.8rem,4vw,2.4rem)] font-bold leading-[1.1]">
          Checkout didn't load
        </h1>
        <p className="mt-4 text-[1rem] leading-[1.6] text-text-muted">
          Please try again in a moment.
        </p>
        <div className="mx-auto mt-8 flex max-w-[320px] flex-col gap-3">
          <button type="button" className={BTN_PRIMARY} onClick={() => window.location.reload()}>
            Try again
          </button>
          <a href="/pricing" className="mt-2 font-medium text-[0.85rem] text-teal hover:underline">
            Back to pricing
          </a>
        </div>
      </div>
    );
  }

  if (mainlandChina && status === "choose") {
    return (
      <div className="mt-6">
        <h1 className="text-[clamp(1.8rem,4vw,2.4rem)] font-bold leading-[1.1]">Choose how to pay</h1>
        <div className="mx-auto mt-8 flex max-w-[360px] flex-col gap-3">
          <button type="button" className={BTN_PRIMARY} onClick={() => open(PADDLE_PRICE_YEARLY)}>
            Yearly plan · ¥98, renews each year
          </button>
          <button type="button" className={BTN_GHOST} onClick={() => open(PADDLE_PRICE_ONE_YEAR)}>
            1 year · ¥98, pay once, no renewal
          </button>
          {/* Paddle decides which payment methods appear, so the buttons only say how the plan renews. */}
          <p className="mt-2 text-[1rem] leading-[1.6]">Pay with Alipay or card at the next step.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-6">
      <h1 className="text-[clamp(1.8rem,4vw,2.4rem)] font-bold leading-[1.1]">Opening checkout…</h1>
      <p className="mt-4 text-[1rem] leading-[1.6] text-text-muted">
        This takes a few seconds.
      </p>
    </div>
  );
}
