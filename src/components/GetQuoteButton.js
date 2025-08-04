"use client";

import { Button } from "@/components/ui/button";

export default function GetQuoteButton() {
  return (
    <Button
      onClick={() => {
        document
          .getElementById("quote-form")
          ?.scrollIntoView({ behavior: "smooth" });
      }}
    >
      Get a Free Quote
    </Button>
  );
}
