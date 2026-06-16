"use client";

import { MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export default function StickyWaButton() {
  const waNumber = process.env.NEXT_PUBLIC_WA_NUMBER;
  const message = encodeURIComponent("Halo, saya tertarik dengan properti di website Anda. Boleh diskusi lebih lanjut?");
  const waLink = `https://wa.me/${waNumber}?text=${message}`;

  return (
    <a
      href={waLink}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "fixed bottom-6 right-6 z-50 flex items-center gap-2",
        "bg-accent text-text-dark font-semibold px-4 py-3 rounded-full shadow-lg",
        "hover:bg-primary hover:text-text-light transition-all duration-300",
        "active:scale-95 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
      )}
      aria-label="Chat via WhatsApp"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="hidden sm:inline">Chat WhatsApp</span>
    </a>
  );
}