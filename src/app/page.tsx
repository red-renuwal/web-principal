import Image from "next/image";

const card =
  "overflow-hidden rounded-2xl border border-white/10 bg-black/20 transition-colors hover:border-emerald-500/30";

const objetivos = [
  {
    icono: "📚",
    titulo: "Gestión del conocimiento",
    texto:
      "Fomentar la integración investigadora y tecnológica de Iberoamérica en el ámbito de las microalgas para la gestión de efluentes industriales. La red identifica prioridades y oportunidades de investigación e innovación, impulsa la participación en programas multilaterales y promueve la transferencia de conocimiento y nuevas tecnologías.",
    extra:
      "Además, se desarrolla una base de datos pública con procedimientos para el aprovechamiento y reciclaje de subproductos industriales mediante microalgas.",
  },
  {
    icono: "📢",
    titulo: "Gestión de la comunicación",
    texto:
      "La red identifica y conecta con empresas iberoamericanas que pueden beneficiarse de las soluciones basadas en microalgas para el tratamiento y valorización de efluentes.",
    extra:
      "Asimismo, cuenta con un plan de difusión, comunicación y divulgación científica mediante diferentes canales y redes sociales para dar visibilidad a las actividades y resultados del proyecto.",
  },
  {
    icono: "🎓",
    titulo: "Gestión educacional",
    texto:
      "Participar en toda la cadena de valor mediante programas de formación orientados a profesionales, administraciones, empresas, investigadores y estudiantes.",
    extra:
      "Se promueven cursos, seminarios, talleres, trabajos de grado, tesis, intercambios y actividades académicas que faciliten la transferencia de conocimiento especializado.",
  },
];

export default function Home() {
  return (
    <main className="px-6 py-16 text-white md:py-24">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-col-reverse items-center gap-8 text-center md:flex-row md:justify-between md:text-left">
          <h1 className="max-w-4xl text-4xl font-bold leading-tight md:text-6xl lg:text-7xl">
            Red iberoamericana para el tratamiento de efluentes con microalgas
          </h1>

          <Image
            className="h-auto w-40 shrink-0 rounded-full md:w-63"
            src="/logo-renuwal.webp"
            alt="Logo de la Red RENUWAL"
            width={252}
            height={252}
          />
        </header>

        <section className="mt-24">
          <div className="mx-auto max-w-5xl text-center">
            <h2 className="mb-6 text-3xl font-bold md:text-5xl">
              Objetivos de la Red RENUWAL
            </h2>
            <p className="text-lg leading-relaxed text-zinc-300">
              El objetivo principal de la Red RENUWAL es disponer de una red
              multi e interdisciplinar que impulse las aplicaciones de las
              microalgas como agentes de reciclaje para la industria y el
              medioambiente dentro del marco de la Economía Circular. Para ello
              se analizan e implementan procedimientos basados en microalgas que
              permitan desarrollar nuevas estrategias sostenibles de
              valorización de biomasa algal.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
            {objetivos.map((o) => (
              <article key={o.titulo} className={card}>
                <div className="border-b border-white/10 bg-emerald-500/5 p-6 md:p-8">
                  <div className="mb-4 text-4xl" aria-hidden="true">
                    {o.icono}
                  </div>
                  <h3 className="text-2xl font-bold text-white">{o.titulo}</h3>
                </div>
                <div className="p-6 md:p-8">
                  <p className="leading-relaxed text-zinc-300">{o.texto}</p>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                    {o.extra}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-8 text-center md:p-10">
            <h3 className="mb-4 text-2xl font-bold text-white md:text-3xl">
              Una visión orientada a la sostenibilidad
            </h3>
            <p className="mx-auto max-w-4xl leading-relaxed text-zinc-300">
              La Red RENUWAL organiza foros, congresos, workshops y mesas
              redondas para impulsar la biotecnología basada en microalgas y
              fomentar los valores de sostenibilidad ambiental. La iniciativa
              promueve una visión industrial y tecnológica alineada con la
              Bioeconomía y la Economía Circular, involucrando a todos los
              sectores sociales y económicos en la protección del medio
              ambiente.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
