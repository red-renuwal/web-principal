import Navbar from "@/components/navbar";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Navbar />
      <div className="flex items-center justify-between gap-8 mt-32 px-6">
        <h1 className="text-7xl font-bold max-w-4xl">
          Red iberoamericana para el tratamiento de efluentes con microalgas
        </h1>

        {/* Logo */}
        <Image
          className="shrink-0 rounded-full flex items-center justify-center bg-cover"
          src={"/logo-renuwal.webp"}
          alt="logo"
          width={252}
          height={252}
        />
      </div>
      {/* objetivos */}
      <section className="mt-32 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-6">
            Objetivos de la Red RENUWAL
          </h2>

          <p className="text-lg text-zinc-300 leading-relaxed">
            El objetivo principal de la Red RENUWAL es disponer de una red multi
            e interdisciplinar que impulse las aplicaciones de las microalgas
            como agentes de reciclaje para la industria y el medioambiente
            dentro del marco de la Economía Circular. Para ello se analizan e
            implementan procedimientos basados en microalgas que permitan
            desarrollar nuevas estrategias sostenibles de valorización de
            biomasa algal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          {/* Conocimiento */}
          <article className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-8">
            <div className="text-5xl mb-6">📚</div>

            <h3 className="text-2xl font-semibold mb-4">
              Gestión del conocimiento
            </h3>

            <p className="text-zinc-100 leading-relaxed">
              Fomentar la integración investigadora y tecnológica de
              Iberoamérica en el ámbito de las microalgas para la gestión de
              efluentes industriales. La red identifica prioridades y
              oportunidades de investigación e innovación, impulsa la
              participación en programas multilaterales y promueve la
              transferencia de conocimiento y nuevas tecnologías.
            </p>

            <p className="text-zinc-300 mt-4">
              Además, se desarrolla una base de datos pública con procedimientos
              para el aprovechamiento y reciclaje de subproductos industriales
              mediante microalgas.
            </p>
          </article>

          {/* Comunicación */}
          <article className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-8">
            <div className="text-5xl mb-6">📢</div>

            <h3 className="text-2xl font-semibold mb-4">
              Gestión de la comunicación
            </h3>

            <p className="text-zinc-100 leading-relaxed">
              La red identifica y conecta con empresas iberoamericanas que
              pueden beneficiarse de las soluciones basadas en microalgas para
              el tratamiento y valorización de efluentes.
            </p>

            <p className="text-zinc-300 mt-4">
              Asimismo, cuenta con un plan de difusión, comunicación y
              divulgación científica mediante diferentes canales y redes
              sociales para dar visibilidad a las actividades y resultados del
              proyecto.
            </p>
          </article>

          {/* Educación */}
          <article className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-8">
            <div className="text-5xl mb-6">🎓</div>

            <h3 className="text-2xl font-semibold mb-4">Gestión educacional</h3>

            <p className="text-zinc-100 leading-relaxed">
              Participar en toda la cadena de valor mediante programas de
              formación orientados a profesionales, administraciones, empresas,
              investigadores y estudiantes.
            </p>

            <p className="text-zinc-300 mt-4">
              Se promueven cursos, seminarios, talleres, trabajos de grado,
              tesis, intercambios y actividades académicas que faciliten la
              transferencia de conocimiento especializado.
            </p>
          </article>
        </div>

        <div className="mt-16 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-10 text-center">
          <h3 className="text-3xl font-bold mb-4">
            Una visión orientada a la sostenibilidad
          </h3>

          <p className="text-zinc-200 max-w-4xl mx-auto leading-relaxed">
            La Red RENUWAL organiza foros, congresos, workshops y mesas redondas
            para impulsar la biotecnología basada en microalgas y fomentar los
            valores de sostenibilidad ambiental. La iniciativa promueve una
            visión industrial y tecnológica alineada con la Bioeconomía y la
            Economía Circular, involucrando a todos los sectores sociales y
            económicos en la protección del medio ambiente.
          </p>
        </div>
      </section>
    </>
  );
}
