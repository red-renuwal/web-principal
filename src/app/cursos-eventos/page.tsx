const cursos = [
  {
    tipo: "MOOC: curso gratuito de microalgas",
    titulo:
      "Curso Básico de Microalgas: De la Biología a las Innovaciones Sostenibles",
    certificado: "Emisión de certificado de 4 h tras completar el curso.",
    url: "https://class.redclara.net/cyted/curso-basico-de-microalgas/",
  },
];

export default function CursosYEventos() {
  return (
    <main className="px-6 py-16 text-white md:py-24">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-12 text-center text-4xl font-bold md:text-6xl">
          Cursos y eventos
        </h1>

        <div className="grid gap-8">
          {cursos.map((curso) => (
            <article
              key={curso.url}
              className="overflow-hidden rounded-2xl border border-white/10 bg-black/20 transition-colors hover:border-emerald-500/30"
            >
              <div className="border-b border-white/10 bg-emerald-500/5 p-6 md:p-8">
                <p className="mb-3 text-sm font-medium text-emerald-400">
                  {curso.tipo}
                </p>
                <h2 className="text-2xl font-bold md:text-3xl">
                  {curso.titulo}
                </h2>
              </div>

              <div className="flex flex-col items-start justify-between gap-5 p-6 md:flex-row md:items-center md:p-8">
                <p className="leading-relaxed text-zinc-300">
                  {curso.certificado}
                </p>

                <a
                  href={curso.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 rounded-full border border-emerald-500/20 bg-emerald-500/15 px-5 py-2 font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20"
                >
                  Acceder al curso
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
