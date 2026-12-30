"use client";

import { ReactNode, useState } from "react";

// Nombre del país (sin tildes, en minúsculas) -> código ISO
const codigos: Record<string, string> = {
  argentina: "ar",
  bolivia: "bo",
  brasil: "br",
  chile: "cl",
  colombia: "co",
  "costa rica": "cr",
  cuba: "cu",
  ecuador: "ec",
  "el salvador": "sv",
  espana: "es",
  guatemala: "gt",
  honduras: "hn",
  mexico: "mx",
  nicaragua: "ni",
  panama: "pa",
  paraguay: "py",
  peru: "pe",
  portugal: "pt",
  "puerto rico": "pr",
  "republica dominicana": "do",
  uruguay: "uy",
  venezuela: "ve",
};

const normalizar = (texto: string) =>
  texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ");

interface Props {
  paises: { nombre: string; contenido: ReactNode }[];
}

export default function FiltroPaises({ paises }: Props) {
  const [activo, setActivo] = useState<string | null>(null);

  const boton = (seleccionado: boolean) =>
    `flex cursor-pointer items-center gap-3 rounded-full border px-4 py-2 text-sm transition-colors ${
      seleccionado
        ? "border-emerald-400 bg-emerald-500/10 text-emerald-300"
        : "border-white/10 bg-white/5 text-zinc-300 hover:border-emerald-500/30"
    }`;

  const visibles = paises.filter((p) => !activo || p.nombre === activo);

  return (
    <>
      <div
        role="group"
        aria-label="Filtrar por país"
        className="mb-16 flex flex-wrap gap-3"
      >
        <button
          type="button"
          aria-pressed={!activo}
          onClick={() => setActivo(null)}
          className={boton(!activo)}
        >
          Todos los países
        </button>

        {paises.map(({ nombre }) => {
          const codigo = codigos[normalizar(nombre)];

          return (
            <button
              key={nombre}
              type="button"
              aria-pressed={activo === nombre}
              onClick={() => setActivo(activo === nombre ? null : nombre)}
              className={boton(activo === nombre)}
            >
              {codigo && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={`https://flagcdn.com/w80/${codigo}.png`}
                  alt={nombre}
                  className="h-5 w-7 rounded-sm object-cover"
                />
              )}
              {nombre}
            </button>
          );
        })}
      </div>

      <div className="space-y-20">
        {visibles.map((p) => (
          <div key={p.nombre}>{p.contenido}</div>
        ))}
      </div>
    </>
  );
}
