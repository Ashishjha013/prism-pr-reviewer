"use client";

import { useRouter } from "next/navigation";
import Script from "next/script";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { statusButtonClass } from "@/features/dashboard/lib/status-style";
import { startProSubscription } from "@/lib/billing";

type RazorpayCheckout = new (options: Record<string, unknown>) => {
  open: () => void;
};

declare global {
  interface Window {
    Razorpay?: RazorpayCheckout;
  }
}

const RAZORPAY_SCRIPT_URL = "https://checkout.razorpay.com/v1/checkout.js";

export function UpgradeButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleUpgrade() {
    const key = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    if (!key) {
      toast.error("Razorpay is not configured yet.");
      return;
    }

    if (!window.Razorpay) {
      toast.error("Checkout is still loading. Please try again shortly.");
      return;
    }

    setLoading(true);

    try {
      const { subscriptionId } = await startProSubscription();
      const checkout = new window.Razorpay({
        key,
        subscription_id: subscriptionId,
        name: "Prism PR Reviewer",
        description: "Pro plan — unlimited AI reviews",
        handler: () => {
          toast.success("Payment received. Pro access will activate shortly.");
          setLoading(false);
          router.refresh();
        },
        modal: {
          ondismiss: () => setLoading(false),
        },
      });

      checkout.open();
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Could not start checkout.";
      toast.error(message);
      setLoading(false);
    }
  }

  return (
    <>
      <Script src={RAZORPAY_SCRIPT_URL} strategy="lazyOnload" />
      <Button
        onClick={handleUpgrade}
        disabled={loading}
        className={statusButtonClass.success}
      >
        {loading ? "Opening checkout…" : "Upgrade to Pro"}
      </Button>
    </>
  );
}
