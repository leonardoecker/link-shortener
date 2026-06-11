import NotFoundIllustration from "../assets/illustrations/404.svg";
import { NotFoundCard } from "../components/ui/NotFoundCard";

export function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-200 px-4">
      <NotFoundCard>
        <img
          src={NotFoundIllustration}
          alt="Página não encontrada"
          className="mb-8 w-full max-w-30 md:max-w-48.5"
        />
        <h1 className="text-center text-lg font-bold text-gray-600 md:text-xl">
          Link não encontrado
        </h1>

        <p className="text-center text-sm text-gray-500 md:text-md">
          O link que você está tentando acessar não existe, foi removido ou é
          uma URL inválida. Saiba mais em{" "}
          <a
            href={"/"}
            rel="noopener noreferrer"
            className="font-semibold text-blue-base hover:underline"
          >
            brev.ly
          </a>
          .
        </p>
      </NotFoundCard>
    </main>
  );
}
