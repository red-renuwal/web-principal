import Link from "next/link";

const menuItems = [
  { name: "Publicaciones", href: "#publicaciones" },
  { name: "Cursos y Eventos", href: "/cursos-eventos" },
  { name: "Integrantes", href: "/integrantes" },
  { name: "Galería", href: "#galeria" },
  { name: "Contacto", href: "#contacto" },
];

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur border-b">
      <div className="max-w-7xl mx-auto px-6 relative">
        <Link href={"/"} className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl font-bold text-green-100">
          Renuwal
        </Link>

        <ul className="flex justify-center gap-6 py-4 text-sm font-medium">
          {menuItems.map((item) => (
            <li key={item.name}>
              <Link
                href={item.href}
                className="px-3 py-2 rounded-md text-green-100 hover:text-emerald-300 transition"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
