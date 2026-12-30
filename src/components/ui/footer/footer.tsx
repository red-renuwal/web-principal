import Link from "next/link";
import Copyright from "./copyright";
import Ondas from "./ondas";

const email = "renuwal-cyted@ucm.es";

const redes = [
  { nombre: "Instagram", url: "https://www.instagram.com/renuwalcyted/" },
  {
    nombre: "YouTube",
    url: "https://www.youtube.com/channel/UCngLLozh_LLgZP7J_fLUW9A/featured",
  },
  {
    nombre: "Facebook",
    url: "https://www.facebook.com/Red-Renuwal-Cyted-108000924395230",
  },
  { nombre: "Twitter (X)", url: "https://twitter.com/RENUWAL_CYTED" },
  {
    nombre: "LinkedIn",
    url: "https://es.linkedin.com/in/renuwal-cyted-9081b2205",
  },
  {
    nombre: "ResearchGate",
    url: "https://www.researchgate.net/profile/Renuwal-Cyted-2",
  },
];

const titulo =
  "mb-4 text-xs font-semibold uppercase tracking-widest text-emerald-400";
const enlace =
  "text-sm text-emerald-50 transition-colors hover:text-emerald-300";

export default function Footer() {
  return (
    <footer className="mt-24 text-white">
      {/* Ondas superiores */}
      <Ondas />

      <div className="bg-emerald-950 px-6">
        <div className="mx-auto grid max-w-6xl gap-10 py-14 md:grid-cols-[2fr_1fr_1.5fr]">
          <div>
            <p className="text-xl font-semibold tracking-wide">Red RENUWAL</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-emerald-100/80">
              Red iberoamericana para el tratamiento de efluentes con
              microalgas.
            </p>

            <h2 className={`${titulo} mt-8`}>Contacto</h2>
            <a href={`mailto:${email}`} className={enlace}>
              {email}
            </a>
          </div>

          <nav aria-label="Secciones">
            <h2 className={titulo}>La red</h2>
            <ul className="space-y-3">
              <li>
                <Link href="/" className={enlace}>
                  Inicio
                </Link>
              </li>
              <li>
                <Link href="/cursos-y-eventos" className={enlace}>
                  Cursos y eventos
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Redes sociales">
            <h2 className={titulo}>Síguenos</h2>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
              {redes.map((red) => (
                <li key={red.nombre}>
                  <a
                    href={red.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={enlace}
                  >
                    {red.nombre}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <Copyright />
      </div>
    </footer>
  );
}
