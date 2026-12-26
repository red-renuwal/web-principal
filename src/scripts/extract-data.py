import json
import re
from pathlib import Path
from openpyxl import load_workbook

ROOT = Path(__file__).resolve().parents[2]

ARCHIVO = ROOT / "listado-componentes-renuwal2026.xlsx"
SALIDA = ROOT / "src" / "data" / "members.json"

ORCID_REGEX = re.compile(r"\d{4}-\d{4}-\d{4}-[\dX]{4}", re.I)
EMAIL_REGEX = re.compile(r"[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}")


def limpiar(valor):
    if valor is None:
        return None

    texto = str(valor).strip()

    return texto or None


def extraer_orcid(valor):
    texto = limpiar(valor)

    if not texto:
        return None

    match = ORCID_REGEX.search(texto)

    if match:
        return f"https://orcid.org/{match.group(0).upper()}"

    return None


def extraer_emails(valor):
    texto = limpiar(valor)

    if not texto:
        return []

    return EMAIL_REGEX.findall(texto)


def es_encabezado(valor):
    if not valor:
        return False

    return valor.upper() in [
        "LIDER DEL GRUPO",
        "EMPRESA REPRESENTANTE",
    ]


def extraer_datos():
    wb = load_workbook(ARCHIVO, data_only=True)

    resultado = []

    for hoja in wb.worksheets:
        pais = hoja.title

        grupos = []
        empresas = []

        grupo_actual = None
        empresa_actual = None
        modo = "grupos"

        for fila in hoja.iter_rows(values_only=True):
            a, b, c, d, e, f = [
                limpiar(fila[i]) if i < len(fila) else None
                for i in range(6)
            ]

            # Detectar encabezados
            if a and a.upper() == "LIDER DEL GRUPO":
                modo = "grupos"
                grupo_actual = None
                continue

            if a and a.upper() == "EMPRESA REPRESENTANTE":
                modo = "empresas"
                empresa_actual = None
                continue

            if modo == "grupos":

                # Nuevo líder
                if a and not extraer_emails(a) and not es_encabezado(a):

                    grupo_actual = {
                        "lider": {
                            "nombre": a,
                            "email": None,
                            "centro": b,
                            "orcid": extraer_orcid(c),
                        },
                        "miembros": [],
                    }

                    grupos.append(grupo_actual)

                # Email del líder
                elif a and grupo_actual:
                    emails = extraer_emails(a)

                    if emails:
                        grupo_actual["lider"]["email"] = " / ".join(emails)

                # Miembros
                if d and grupo_actual:
                    grupo_actual["miembros"].append({
                        "nombre": d,
                        "centro": e,
                        "orcid": extraer_orcid(f),
                    })

            elif modo == "empresas":

                # Nuevo representante
                if a and not extraer_emails(a) and not a.startswith("http"):

                    empresa_actual = {
                        "representante": {
                            "nombre": a,
                            "email": None,
                            "orcid": None,
                        },
                        "empresa": b,
                        "miembros": [],
                    }

                    empresas.append(empresa_actual)

                elif a and empresa_actual:

                    emails = extraer_emails(a)

                    if emails:
                        empresa_actual["representante"]["email"] = (
                            " / ".join(emails)
                        )

                    orcid = extraer_orcid(a)

                    if orcid:
                        empresa_actual["representante"]["orcid"] = orcid

                # En las secciones de empresas,
                # los miembros están en C y sus ORCID en D.
                if c and empresa_actual:
                    empresa_actual["miembros"].append({
                        "nombre": c,
                        "orcid": extraer_orcid(d),
                    })

        resultado.append({
            "pais": pais,
            "grupos": grupos,
            "empresas": empresas,
        })

        print(
            f"{pais}: {len(grupos)} grupos, "
            f"{len(empresas)} empresas"
        )

    SALIDA.parent.mkdir(parents=True, exist_ok=True)

    with open(SALIDA, "w", encoding="utf-8") as archivo:
        json.dump(
            resultado,
            archivo,
            ensure_ascii=False,
            indent=2,
        )

    print(f"\nJSON generado en: {SALIDA}")


if __name__ == "__main__":
    extraer_datos()