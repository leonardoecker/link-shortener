import { Navigate, useParams } from "react-router-dom";
import RedirectIllustration from "../assets/illustrations/redirect.svg";
import { RedirectCard } from "../components/ui/RedirectCard";
import { getOriginalUrl } from "../api/get-original-url";
import { updateAccessCount } from "../api/update-access-count";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";

export function RedirectPage() {
  const { shortUrl } = useParams();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["link", shortUrl],
    queryFn: () => getOriginalUrl(shortUrl!),
    enabled: !!shortUrl,
    retry: false,
  });

  useEffect(() => {
    async function handleRedirect() {
      if (!data?.originalUrl || !shortUrl) {
        return;
      }

      try {
        await updateAccessCount(shortUrl!);
        setTimeout(() => {
          window.location.replace(data.originalUrl);
        }, 1500);
      } catch {
        window.location.replace(data.originalUrl);
      }
    }
    handleRedirect();
  }, [data, shortUrl]);

  if (!shortUrl) {
    return <Navigate to="/404" replace />;
  }

  if (isError) {
    return <Navigate to="/404" replace />;
  }

  if (!isLoading && !data?.originalUrl) {
    return <Navigate to="/404" replace />;
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-200 px-4">
      <RedirectCard>
        <img
          src={RedirectIllustration}
          alt="Redirecionando"
          className="mb-4 w-18 max-w-30 md:max-w-48.5"
        />
        <h1 className="text-center text-lg font-bold text-gray-600 md:text-xl">
          Redirecionando...
        </h1>
        <p className="text-center text-sm text-gray-500 md:text-md">
          O link será aberto automaticamente em alguns instantes.
          <br />
          Não foi redirecionado?{" "}
          <a
            href={data?.originalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-blue-base hover:underline"
          >
            Acesse aqui
          </a>
        </p>
      </RedirectCard>
    </main>
  );
}
