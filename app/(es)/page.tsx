import HomePage from "@/components/HomePage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  locale: "es",
  title: "Naralimon | Algo extraordinario está tomando forma",
  description: "Naralimon prepara una nueva etapa llena de ideas originales, creaciones inesperadas y proyectos por descubrir. Muy pronto.",
  path: "/",
  alternatePath: "/en",
});

export default function Page() {
  return <HomePage locale="es" />;
}
