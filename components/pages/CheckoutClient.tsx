"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  PADDLE_JS_URL,
  PADDLE_PRICE_ONE_YEAR,
  PADDLE_PRICE_YEARLY,
  PADDLE_SUCCESS_URL,
} from "@/lib/paddle";

/** The words on the checkout page, in the page's language. */
export type CheckoutText = {
  closedTitle: string;
  closedBody: string;
  tryAgain: string;
  backToPricing: string;
  errorTitle: string;
  errorBody: string;
  chooseTitle: string;
  yearlyPlan: string;
  oneYear: string;
  payNote: string;
  openingTitle: string;
  openingBody: string;
};

const EN_TEXT: CheckoutText = {
  closedTitle: "Checkout closed",
  closedBody: "You haven't been charged.",
  tryAgain: "Try again",
  backToPricing: "Back to pricing",
  errorTitle: "Checkout didn't load",
  errorBody: "Please try again in a moment.",
  chooseTitle: "Choose how to pay",
  yearlyPlan: "Yearly plan · ¥98, renews each year",
  oneYear: "1 year · ¥98, pay once, no renewal",
  payNote: "Pay with Alipay or card at the next step.",
  openingTitle: "Opening checkout…",
  openingBody: "This takes a few seconds.",
};

type PaddleEvent = { name?: string };
type PaddleGlobal = {
  Initialize: (opts: { token: string; eventCallback?: (e: PaddleEvent) => void }) => void;
  Checkout: {
    open: (opts: {
      items: { priceId: string; quantity: number }[];
      customData?: Record<string, string>;
      settings?: {
        displayMode?: "overlay";
        successUrl?: string;
        theme?: "light" | "dark";
        /** Paddle's checkout language. Left out for English (Paddle picks it itself). */
        locale?: string;
      };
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
  text = EN_TEXT,
  paddleLocale,
  pricingHref = "/pricing",
}: {
  token: string;
  clientToken: string;
  mainlandChina: boolean;
  /** Page text in the page's language (default English). */
  text?: CheckoutText;
  /** Language of Paddle's own checkout, e.g. "zh-Hans" on /zh/checkout. */
  paddleLocale?: string;
  /** Where "Back to pricing" goes. */
  pricingHref?: string;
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
            ...(paddleLocale ? { locale: paddleLocale } : {}),
          },
        });
      } catch {
        setStatus("error");
      }
    },
    [clientToken, onEvent, token, paddleLocale],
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
        <h1 className="text-[clamp(1.8rem,4vw,2.4rem)] font-bold leading-[1.1]">{text.closedTitle}</h1>
        <p className="mt-4 text-[1rem] leading-[1.6] text-text-muted">{text.closedBody}</p>
        <div className="mx-auto mt-8 flex max-w-[320px] flex-col gap-3">
          <button
            type="button"
            className={BTN_PRIMARY}
            onClick={() => (mainlandChina ? setStatus("choose") : open(lastPrice.current))}
          >
            {text.tryAgain}
          </button>
          <a href={pricingHref} className="mt-2 font-medium text-[0.85rem] text-teal hover:underline">
            {text.backToPricing}
          </a>
        </div>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="mt-6">
        <h1 className="text-[clamp(1.8rem,4vw,2.4rem)] font-bold leading-[1.1]">
          {text.errorTitle}
        </h1>
        <p className="mt-4 text-[1rem] leading-[1.6] text-text-muted">
          {text.errorBody}
        </p>
        <div className="mx-auto mt-8 flex max-w-[320px] flex-col gap-3">
          <button type="button" className={BTN_PRIMARY} onClick={() => window.location.reload()}>
            {text.tryAgain}
          </button>
          <a href={pricingHref} className="mt-2 font-medium text-[0.85rem] text-teal hover:underline">
            {text.backToPricing}
          </a>
        </div>
      </div>
    );
  }

  if (mainlandChina && status === "choose") {
    return (
      <div className="mt-6">
        <h1 className="text-[clamp(1.8rem,4vw,2.4rem)] font-bold leading-[1.1]">{text.chooseTitle}</h1>
        <div className="mx-auto mt-8 flex max-w-[360px] flex-col gap-3">
          <button type="button" className={BTN_PRIMARY} onClick={() => open(PADDLE_PRICE_YEARLY)}>
            {text.yearlyPlan}
          </button>
          <button type="button" className={BTN_GHOST} onClick={() => open(PADDLE_PRICE_ONE_YEAR)}>
            {text.oneYear}
          </button>
          {/* Paddle decides which payment methods appear, so the buttons only say how the plan renews. */}
          <p className="mt-2 text-[1rem] leading-[1.6]">{text.payNote}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-6">
      <h1 className="text-[clamp(1.8rem,4vw,2.4rem)] font-bold leading-[1.1]">{text.openingTitle}</h1>
      <p className="mt-4 text-[1rem] leading-[1.6] text-text-muted">
        {text.openingBody}
      </p>
    </div>
  );
}
