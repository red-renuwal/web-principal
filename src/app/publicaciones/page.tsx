import Image from "next/image";

const enlaceHistorico = "https://www.cyted.org/web_redes.php?id_rede=108";

const publicaciones = [
  {
    titulo:
      "Economía circular y sostenibilidad con microalgas en el tratamiento de efluentes",
    resumen: [
      "Este documento reúne los resúmenes de las ponencias aceptadas para su presentación en el evento ECOSOMA-RENUWAL 2026, celebrado en el ITCR de Costa Rica, y está dedicado a la economía circular y la sostenibilidad con microalgas en el tratamiento de efluentes. Se incluyen 25 trabajos de grupos de investigación de Argentina, Colombia, Costa Rica, Ecuador, España, México, Perú y República Dominicana.",
      "Los trabajos se organizan en cuatro ejes temáticos: el tratamiento y la biorremediación de efluentes con microalgas, la producción de biomasa microalgal y los bioprocesos, la valorización de la biomasa como bioestimulantes y productos de valor agregado, y las aplicaciones de las microalgas en acuicultura.",
    ],
    portada: { src: "/publicaciones/resumenes.jpg", ancho: 402, alto: 553 },
    url: "https://drive.google.com/file/d/12aQcjnEtjBsXFw3zB-Go-42UW-S8erD7/view?usp=sharing",
  },
  {
    titulo:
      "Libro de Actas de ECOSOMA-RENUWAL: Economía circular y sostenibilidad con microalgas en el tratamiento de efluentes",
    resumen: [
      "En el año 2026, el CIB del Instituto Tecnológico de Costa Rica, La Red Iberoamericana para el Tratamiento de Efluentes con Microalgas (RENUWAL) y el equipo de investigación del Laboratorio de Microalgas, ha organizado un workshop ECOSOMA-RENUWAL con participación bimodal durante el mes de Julio de 2026. En este trabajo se recogen las actividades realizadas a lo largo de este evento.",
    ],
    web: "https://economia-circular-workshop.my.canva.site",
    portada: { src: "/publicaciones/actas.jpg", ancho: 720, alto: 1040 },
    url: "https://drive.google.com/file/d/1C5scHHCs-R7fb_MYmeLoqf85zUR-gpfc/view?usp=sharing",
  },
  {
    titulo:
      "Infografías: avances en economía circular y sostenibilidad con microalgas, ECOSOMA-RENUWAL 2026",
    resumen: [
      "En este documento se reúne una serie de infografías elaboradas a partir de los pósteres científicos presentados durante el más reciente encuentro ECOSOMA-RENUWAL 2026: Economía circular y sostenibilidad con microalgas en el tratamiento de efluentes, celebrado del 1 al 3 de julio de 2026 en el Tecnológico de Costa Rica, Cartago. Esta publicación busca preservar y divulgar las principales contribuciones compartidas durante el evento, facilitando futuras consultas y dando continuidad al intercambio de conocimientos generado entre investigadores, académicos y estudiantes. El encuentro se desarrolló gracias a la Red Iberoamericana para el Tratamiento de Efluentes con Microalgas (RENUWAL), vinculada al Programa Iberoamericano de Ciencia y Tecnología para el Desarrollo (CYTED). La red promueve la cooperación científica y tecnológica entre diversas instituciones iberoamericanas, con especial interés en el desarrollo de soluciones sostenibles basadas en microalgas.",
      "A lo largo de la actividad se presentaron investigaciones relacionadas con el uso de microalgas en el tratamiento y valorización de efluentes, la producción de biomasa, el desarrollo de bioprocesos y la obtención de productos de valor agregado, destacando su aporte potencial a la sostenibilidad y a la economía circular.",
    ],
    portada: { src: "/publicaciones/infografias.jpg", ancho: 800, alto: 454 },
    url: "https://drive.google.com/file/d/16Cr3wkI7J0mioAtJMsPgdkSjvNVVut0d/view?usp=sharing",
  },
];

const boton =
  "inline-block rounded-full border border-emerald-500/20 bg-emerald-500/10 px-5 py-2 font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20";

export default function PublicacionesPage() {
  return (
    <main className="px-6 py-16 text-white md:py-24">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-12 text-center text-4xl font-bold md:text-6xl">
          Publicaciones
        </h1>

        <section className="mb-16 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-8 text-center">
          <p className="mb-5 leading-relaxed text-zinc-300">
            Las publicaciones de la red RENUWAL desde el 2020 hasta el 2025 se
            pueden encontrar en:
          </p>
          <a href={enlaceHistorico} target="_blank" rel="noopener noreferrer" className={boton}>
            Publicaciones 2020–2025 en CYTED
          </a>
        </section>

        <h2 className="mb-8 text-3xl font-bold md:text-4xl">Publicaciones 2026</h2>

        <div className="space-y-8">
          {publicaciones.map((pub) => (
            <article
              key={pub.url}
              className="grid gap-8 rounded-2xl border border-white/10 bg-black/20 p-6 transition-colors hover:border-emerald-500/30 md:grid-cols-[260px_1fr] md:p-8"
            >
              <Image
                src={pub.portada.src}
                alt={`Carátula: ${pub.titulo}`}
                width={pub.portada.ancho}
                height={pub.portada.alto}
                className="mx-auto h-auto w-full max-w-65 self-start rounded-lg"
              />

              <div>
                <p className="mb-3 text-sm font-medium text-emerald-400">Año 2026</p>
                <h3 className="mb-4 text-2xl font-bold">{pub.titulo}</h3>

                {pub.resumen.map((parrafo) => (
                  <p key={parrafo} className="mb-4 leading-relaxed text-zinc-300">
                    {parrafo}
                  </p>
                ))}

                {pub.web && (
                  <p className="mb-4 text-sm text-zinc-400">
                    Página web del evento:{" "}
                    <a href={pub.web} target="_blank" rel="noopener noreferrer" className="break-all text-emerald-400 hover:underline">
                      {pub.web}
                    </a>
                  </p>
                )}

                <a href={pub.url} target="_blank" rel="noopener noreferrer" className={`${boton} mt-2`}>
                  Ver documento
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}