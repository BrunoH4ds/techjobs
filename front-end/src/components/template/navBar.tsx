"use client";

import { useState } from "react";
import { IconMenu2, IconX } from "@tabler/icons-react";
import LinksTab from "../comp_template/NavBarComp/LinksTab";
import Logo from "../shared/Logo";
import AuthActions from "../comp_template/NavBarComp/AuthActions";

export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <nav
      className="
        bg-secondary
        shadow
        rounded-b-md
      "
    >
      {/* Linha principal */}
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Logo />
        </div>

        {/* Links desktop */}
        <div className="hidden md:flex">
          <LinksTab />
        </div>

        {/* Auth desktop */}
        <div className="hidden md:flex">
          <AuthActions />
        </div>

        {/* Botão mobile */}
        <div className="md:hidden">
          <button
            onClick={toggleMenu}
            className="
              hover:text-primary
              transition-colors
            "
          >
            <IconMenu2 size={32} />
          </button>
        </div>
      </div>

      {/* Drawer mobile */}
      <div
        className={`
          fixed top-0 right-0 h-full w-72
          bg-secondary
          border-l border-border
          shadow-xl
          p-6
          transition-transform duration-300 ease-in-out
          ${isMenuOpen ? "translate-x-0" : "translate-x-full"}
          md:hidden z-50
        `}
      >
        <div className="flex flex-col flex-1 h-full">
          {/* Fechar */}
          <div className="flex justify-end">
            <button
              onClick={toggleMenu}
              className="
              hover:text-primary
              transition-colors
            "
            >
              <IconX size={28} />
            </button>
          </div>

          {/* Conteúdo */}
          <div className="mt-10 flex flex-col items-center h-full justify-between gap-6">
            <LinksTab isMobile />
            <AuthActions />
          </div>
        </div>
      </div>

      {/* Overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/70 z-40 md:hidden"
          onClick={toggleMenu}
        />
      )}
    </nav>
  );
}
