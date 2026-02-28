"use client";

import Link from "next/link";
import Image from "next/image";
import { IconCaretDownFilled } from "@tabler/icons-react";

interface HeroButton {
  label: string;
  href: string;
  variant?: "primary" | "secondary";
}

interface HeroProps {
  title: React.ReactNode;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
  buttons?: HeroButton[];
  showScrollIndicator?: boolean;
  minHeight?: string;
}

export default function Hero({
  title,
  description,
  imageSrc,
  imageAlt = "",
  buttons = [],
  showScrollIndicator = false,
  minHeight = "calc(100vh - 118px)",
}: HeroProps) {
  return (
    <section
      className="relative flex flex-col items-center justify-center text-center"
      style={{ minHeight }}
    >
      <div className="max-w-6xl flex flex-col md:flex-row justify-between gap-12 items-center px-6">
        {/* Texto */}
        <div className="text-center md:text-left space-y-6 md:w-3/5">
          <h1 className="text-4xl md:text-5xl font-bold">
            {title}
          </h1>

          <p className="text-lg text-gray-400">
            {description}
          </p>

          {/* Botões */}
          {buttons.length > 0 && (
            <div className="flex gap-4 mt-6 justify-center md:justify-start">
              {buttons.map((btn, index) => (
                <Link key={index} href={btn.href}>
                  <button
                    className={`
                      font-semibold
                      px-6 py-3
                      rounded-lg
                      transition-colors
                      cursor-pointer
                      ${
                        btn.variant === "secondary"
                          ? "border border-border hover:bg-accent hover:text-black"
                          : "bg-primary text-black hover:bg-primary-hover"
                      }
                    `}
                  >
                    {btn.label}
                  </button>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Imagem */}
        {imageSrc && (
          <div className="flex justify-center md:w-2/5">
            <Image
              src={imageSrc}
              alt={imageAlt}
              width={480}
              height={480}
              className="object-cover rounded-xl"
              priority
            />
          </div>
        )}
      </div>

      {/* Indicador de scroll */}
      {showScrollIndicator && (
        <div className="absolute bottom-6 left-0 w-full flex justify-center pointer-events-none">
          <IconCaretDownFilled size={42} className="animate-bounce" />
        </div>
      )}
    </section>
  );
}
