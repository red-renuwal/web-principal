"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const menuItems = [
  { name: "Publicaciones", href: "/publicaciones" },
  { name: "Cursos y Eventos", href: "/cursos-eventos" },
  { name: "Integrantes", href: "/integrantes" },
  { name: "Galería", href: "#galeria" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative flex items-center justify-between h-16">

          {/* Logo */}
          <Link
            href="/"
            className="text-2xl font-bold text-green-100"
            onClick={() => setIsOpen(false)}
          >
            Renuwal
          </Link>

          {/* Menú escritorio */}
          <ul className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center gap-6 text-sm font-medium">
            {menuItems.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className="px-3 py-2 rounded-md text-green-100 hover:text-emerald-300 transition whitespace-nowrap"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Botón móvil */}
          <button
            type="button"
            className="lg:hidden text-green-100 hover:text-emerald-300 transition"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Menú móvil */}
        {isOpen && (
          <ul
            id="mobile-menu"
            className="lg:hidden flex flex-col gap-2 pb-6 pt-2 border-t border-white/10"
          >
            {menuItems.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 rounded-md text-sm font-medium text-green-100 hover:bg-white/5 hover:text-emerald-300 transition"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </nav>
  );
};

export default Navbar;