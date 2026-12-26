import MEMBERS from "@/data/members.json";

type Member = {
  nombre: string;
  centro?: string | null;
  orcid: string | null;
};

type Leader = {
  nombre: string;
  email: string | null;
  centro: string | null;
  orcid: string | null;
};

type Group = {
  lider: Leader;
  miembros: Member[];
};

type Company = {
  representante: {
    nombre: string;
    email: string | null;
    orcid: string | null;
  };
  empresa: string | null;
  miembros: Member[];
};

type Country = {
  pais: string;
  grupos: Group[];
  empresas: Company[];
};

// Extrae y normaliza el ORCID.
// Admite tanto URLs como identificadores y HTML del Excel.
function getOrcidUrl(value: string | null): string | null {
  if (!value) return null;

  const match = value.match(
    /\d{4}-\d{4}-\d{4}-[\dX]{4}/i
  );

  if (!match) return null;

  return `https://orcid.org/${match[0].toUpperCase()}`;
}

// Componente reutilizable para enlaces ORCID
function OrcidLink({ orcid }: { orcid: string | null }) {
  const url = getOrcidUrl(orcid);

  if (!url) return null;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 text-sm font-medium text-emerald-400 transition-colors hover:text-emerald-300"
    >
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#A6CE39] text-xs font-bold text-white">
        iD
      </span>

      Ver perfil ORCID
      <span aria-hidden="true">↗</span>
    </a>
  );
}

// Componente para mostrar correos
function EmailLinks({ email }: { email: string | null }) {
  if (!email) return null;

  const emails = email.match(
    /[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/g
  );

  if (!emails) return null;

  return (
    <div className="flex flex-col gap-1">
      {emails.map((address, index) => (
        <a
          key={`${address}-${index}`}
          href={`mailto:${address}`}
          className="break-all text-sm text-zinc-400 transition-colors hover:text-emerald-400"
        >
          {address}
        </a>
      ))}
    </div>
  );
}

// Tarjeta de integrante
function MemberCard({ member }: { member: Member }) {
  return (
    <article className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-black/20 p-5 transition-colors hover:border-emerald-500/30 hover:bg-white/5">
      <div>
        <h5 className="text-lg font-semibold text-white">
          {member.nombre}
        </h5>

        {member.centro && (
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            {member.centro}
          </p>
        )}
      </div>

      {member.orcid && (
        <div className="mt-5">
          <OrcidLink orcid={member.orcid} />
        </div>
      )}
    </article>
  );
}

// Tarjeta de grupo investigador
function GroupCard({
  group,
  index,
}: {
  group: Group;
  index: number;
}) {
  return (
    <article className="overflow-hidden rounded-2xl border border-white/10 bg-black/20">
      {/* Cabecera del grupo */}
      <div className="border-b border-white/10 bg-emerald-500/5 p-6 md:p-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
            Grupo de investigación {index + 1}
          </span>

          <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">
            {group.miembros.length} integrantes
          </span>
        </div>

        {/* Líder */}
        <div>
          <p className="mb-2 text-sm font-medium text-zinc-400">
            Líder del grupo
          </p>

          <h3 className="text-2xl font-bold text-white md:text-3xl">
            {group.lider.nombre}
          </h3>

          {group.lider.centro && (
            <p className="mt-3 max-w-3xl leading-relaxed text-zinc-300">
              {group.lider.centro}
            </p>
          )}

          <div className="mt-5 flex flex-wrap items-start gap-6">
            <EmailLinks email={group.lider.email} />

            <OrcidLink orcid={group.lider.orcid} />
          </div>
        </div>
      </div>

      {/* Integrantes */}
      {group.miembros.length > 0 && (
        <div className="p-6 md:p-8">
          <h4 className="mb-6 text-xl font-semibold text-white">
            Equipo investigador
          </h4>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {group.miembros.map((member, index) => (
              <MemberCard
                key={`${member.nombre}-${index}`}
                member={member}
              />
            ))}
          </div>
        </div>
      )}
    </article>
  );
}

// Tarjeta de empresa colaboradora
function CompanyCard({ company }: { company: Company }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-amber-500/20 bg-amber-500/5">
      <div className="border-b border-amber-500/10 p-6 md:p-8">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-amber-400">
          Empresa colaboradora
        </p>

        <h3 className="text-2xl font-bold text-white">
          {company.empresa || "Empresa"}
        </h3>

        <div className="mt-6">
          <p className="mb-2 text-sm text-zinc-400">
            Representante
          </p>

          <h4 className="text-xl font-semibold text-white">
            {company.representante.nombre}
          </h4>

          <div className="mt-4 flex flex-wrap items-start gap-6">
            <EmailLinks
              email={company.representante.email}
            />

            <OrcidLink
              orcid={company.representante.orcid}
            />
          </div>
        </div>
      </div>

      {/* Miembros de la empresa */}
      {company.miembros.length > 0 && (
        <div className="p-6 md:p-8">
          <h4 className="mb-6 text-xl font-semibold">
            Equipo colaborador
          </h4>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {company.miembros.map((member, index) => (
              <MemberCard
                key={`${member.nombre}-${index}`}
                member={member}
              />
            ))}
          </div>
        </div>
      )}
    </article>
  );
}

// Página principal
export default function IntegrantesPage() {
  const countries = MEMBERS as Country[];

  const totalGroups = countries.reduce(
    (total, country) => total + country.grupos.length,
    0
  );

  const totalMembers = countries.reduce(
    (total, country) =>
      total +
      country.grupos.reduce(
        (sum, group) => sum + group.miembros.length,
        0
      ),
    0
  );

  const totalCompanies = countries.reduce(
    (total, country) => total + country.empresas.length,
    0
  );

  return (
    <main className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">

        {/* HERO */}
        <header className="mb-20 text-center">
          <span className="mb-6 inline-block rounded-full border border-emerald-500/20 bg-emerald-500/10 px-5 py-2 text-sm font-medium text-emerald-400">
            Nuestra comunidad científica
          </span>

          <h1 className="mb-8 text-5xl font-bold tracking-tight md:text-7xl">
            Integrantes de la{" "}
            <span className="text-emerald-400">
              Red RENUWAL
            </span>
          </h1>

          <p className="mx-auto max-w-4xl text-lg leading-relaxed text-zinc-400 md:text-xl">
            La Red RENUWAL reúne investigadores, docentes,
            profesionales y entidades de distintos países de
            Iberoamérica que trabajan conjuntamente en el desarrollo
            de soluciones sostenibles basadas en microalgas para
            el tratamiento y valorización de efluentes.
          </p>
        </header>

        {/* ESTADÍSTICAS */}
        <section
          aria-label="Datos de participación"
          className="mb-24 grid grid-cols-2 gap-4 lg:grid-cols-4"
        >
          {[
            {
              label: "Países",
              value: countries.length,
            },
            {
              label: "Grupos de investigación",
              value: totalGroups,
            },
            {
              label: "Miembros investigadores",
              value: totalMembers,
            },
            {
              label: "Empresas colaboradoras",
              value: totalCompanies,
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm"
            >
              <p className="mb-2 text-4xl font-bold text-emerald-400 md:text-5xl">
                {stat.value}
              </p>

              <p className="text-sm text-zinc-400">
                {stat.label}
              </p>
            </div>
          ))}
        </section>

        {/* INTRODUCCIÓN */}
        <section className="mb-16">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Nuestra red internacional
          </h2>

          <p className="max-w-3xl leading-relaxed text-zinc-400">
            Conoce los grupos de investigación y las entidades
            colaboradoras que forman parte de RENUWAL,
            organizados por país.
          </p>
        </section>

        {/* PAÍSES */}
        <div className="space-y-20">
          {countries.map((country) => (
            <section
              key={country.pais}
              id={country.pais
                .toLowerCase()
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "")
                .replace(/\s+/g, "-")}
              className="scroll-mt-24"
            >
              {/* Cabecera del país */}
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
                <div>
                  <h2 className="text-3xl font-bold md:text-4xl">
                    {country.pais}
                  </h2>

                  <p className="mt-2 text-sm text-zinc-400">
                    {country.grupos.length} grupos de investigación
                    {country.empresas.length > 0 &&
                      ` · ${country.empresas.length} empresas colaboradoras`}
                  </p>
                </div>

                <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300">
                  {country.grupos.reduce(
                    (total, group) =>
                      total + group.miembros.length + 1,
                    0
                  )}{" "}
                  investigadores
                </span>
              </div>

              {/* Grupos de investigación */}
              {country.grupos.length > 0 && (
                <div className="space-y-8">
                  {country.grupos.map((group, index) => (
                    <GroupCard
                      key={`${country.pais}-grupo-${index}`}
                      group={group}
                      index={index}
                    />
                  ))}
                </div>
              )}

              {/* Empresas colaboradoras */}
              {country.empresas.length > 0 && (
                <div className="mt-12">
                  <h3 className="mb-6 text-2xl font-semibold">
                    Empresas y entidades colaboradoras
                  </h3>

                  <div className="space-y-6">
                    {country.empresas.map((company, index) => (
                      <CompanyCard
                        key={`${country.pais}-empresa-${index}`}
                        company={company}
                      />
                    ))}
                  </div>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* FOOTER DE LA PÁGINA */}
        <section className="mt-32 rounded-3xl border border-emerald-500/20 bg-emerald-500/5 px-8 py-16 text-center">
          <h2 className="mb-6 text-3xl font-bold md:text-4xl">
            Investigación y colaboración internacional
          </h2>

          <p className="mx-auto max-w-3xl leading-relaxed text-zinc-300">
            La colaboración entre universidades, centros de
            investigación y empresas permite compartir conocimientos,
            impulsar nuevas tecnologías y avanzar hacia soluciones
            sostenibles para el medioambiente.
          </p>
        </section>

      </div>
    </main>
  );
}