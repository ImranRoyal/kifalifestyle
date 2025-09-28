"use client";

import React from "react";
import { FaWhatsapp } from "react-icons/fa";

type WhatsAppButtonProps = {
  message: string;
  label?: string;
  floating?: boolean;
};

export default function WhatsAppButton({
  message,
  label = "Enquiry",
  floating = false,
}: WhatsAppButtonProps) {
  const phone = "919091974163";

  const isMobile =
    typeof navigator !== "undefined" &&
    /android|iphone|ipad|ipod/i.test(navigator.userAgent);

  const whatsappUrl = isMobile
    ? `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
    : `https://web.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 px-6 py-2 rounded-md font-medium shadow-md transition
        ${floating
          ? "fixed bottom-6 right-6 bg-green-600 hover:bg-green-700 p-3 sm:p-4 rounded-full text-white"
          : "bg-green-600 hover:bg-green-700 text-white"
        }`}
    >
      <FaWhatsapp className="text-lg" />
      {!floating && <span>{label}</span>}
    </a>
  );
}
