import { createLink } from "../api/create-link";
import Logo from "../assets/logos/Logo.svg";
import { Button } from "../components/ui/Button";
import { Icons } from "../components/ui/icons";
import { Input } from "../components/ui/Input";
import { InputCard } from "../components/ui/InputCard";
import { TableCard } from "../components/ui/TableCard";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";
import { getLinks } from "../api/get-links";
import { queryClient } from "../lib/query";
import type { AxiosError } from "axios";
import { deleteLink } from "../api/delete-link";
import { exportLinks } from "../api/export-links";
import { useState } from "react";

const createLinkSchema = z.object({
  originalUrl: z.string().refine(
    (value) => {
      try {
        const parsed = new URL(value);
        return ["http:", "https:"].includes(parsed.protocol);
      } catch {
        return false;
      }
    },
    {
      message: "Informe uma URL válida com HTTP ou HTTPS",
    },
  ),
  shortUrl: z
    .string()
    .min(3, "A URL encurtada deve ter no mínimo 3 caracteres")
    .max(30, "A URL encurtada deve ter no máximo 30 caracteres")
    .regex(
      /^[a-zA-Z0-9_-]+$/,
      "A URL encurtada pode conter apenas letras, números, _ e -",
    ),
});

type CreateLinkData = z.infer<typeof createLinkSchema>;

export function HomePage() {
  const frontendUrl = import.meta.env.VITE_FRONTEND_URL;
  const [isExporting, setIsExporting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isValid },
  } = useForm<CreateLinkData>({
    resolver: zodResolver(createLinkSchema),
    mode: "onChange",
    reValidateMode: "onChange",
  });

  const onSubmit = async (data: CreateLinkData) => {
    try {
      await createLink(data);
      await queryClient.invalidateQueries({ queryKey: ["links"] });
      reset();
    } catch (error) {
      const axiosError = error as AxiosError;

      if (axiosError.response?.status === 409) {
        alert("Já existe cadastrado este link encurtado");
        return;
      }

      if (axiosError.response?.status === 400) {
        alert("Alguns campos precisam ser ajustados");
        return;
      }

      alert("Erro interno do servidor");
    }
  };

  const { data, isLoading: isLoadingLinks } = useQuery({
    queryKey: ["links"],
    queryFn: getLinks,
    refetchOnWindowFocus: true,
  });

  async function handleDeleteLink(id: string) {
    const confirmed = window.confirm(
      "Tem certeza que deseja excluir este link?",
    );

    if (!confirmed) {
      return;
    }

    try {
      await deleteLink(id);
      await queryClient.invalidateQueries({ queryKey: ["links"] });
    } catch {
      alert("Falha ao deletar o link");
    }
  }

  async function handleExportLinks() {
    try {
      setIsExporting(true);

      const { reportUrl } = await exportLinks();

      const link = document.createElement("a");
      link.href = reportUrl;
      link.download = "links.csv";

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch {
      alert("Erro ao exportar os links");
    } finally {
      setIsExporting(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-200">
      <div className="mx-auto max-w-6xl px-3 py-8 md:px-6 md:py-16">
        <div className="mb-6 flex justify-center md:mb-8 md:justify-start">
          <img src={Logo} alt="brev.ly" className="w-24 md:w-30" />
        </div>
        <div className="flex flex-col gap-3 md:flex-row md:items-start md:gap-6">
          <div className="w-full md:w-90 md:shrink-0">
            <InputCard>
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-6"
              >
                <h1 className="text-lg font-bold  text-gray-600">Novo Link</h1>
                <Input
                  state={errors.originalUrl?.message ? "error" : "default"}
                  label="Link Original"
                  placeholder="www.exemplo.com.br"
                  {...register("originalUrl")}
                  errorMessage={errors.originalUrl?.message}
                />
                <Input
                  state={errors.shortUrl?.message ? "error" : "default"}
                  label="Link Encurtado"
                  prefix={"brev.ly"}
                  {...register("shortUrl")}
                  errorMessage={errors.shortUrl?.message}
                />

                <Button
                  disabled={isSubmitting || !isValid}
                  size="lg"
                  variant="primary"
                  type="submit"
                >
                  Salvar link
                </Button>
              </form>
            </InputCard>
          </div>

          <div className="w-full md:min-w-0 md:flex-1">
            <TableCard>
              <div className="flex w-full items-center justify-between gap-3">
                <h1 className="text-lg font-bold text-gray-600">Meus Links</h1>

                <Button
                  size="md"
                  variant="secondary"
                  disabled={!data?.links.length || isExporting}
                  className="shrink-0 gap-1 px-3"
                  onClick={handleExportLinks}
                >
                  {isExporting ? (
                    <Icons.Loading className="size-4 animate-spin" />
                  ) : (
                    <Icons.Download />
                  )}
                  Baixar CSV
                </Button>
              </div>

              <div className="border-t border-gray-200">
                {isLoadingLinks ? (
                  <div className="flex items-center justify-center py-8">
                    <Icons.Loading className="size-6 animate-spin" />
                  </div>
                ) : data?.links.length === 0 ? (
                  <div className="flex h-32 flex-col items-center justify-center gap-3">
                    <Icons.Link className="size-8 text-gray-400" />

                    <span className="text-xs uppercase text-gray-500">
                      Ainda não existem links cadastrados
                    </span>
                  </div>
                ) : (
                  <div className="max-h-80 overflow-y-auto">
                    {data?.links.map((link) => (
                      <div
                        key={link.id}
                        className="
                        grid
                        grid-cols-[minmax(0,1fr)_auto_auto]
                        items-center
                        gap-x-3
                        gap-y-2
                        border-b
                        border-gray-200
                        py-4
                        sm:grid-cols-[minmax(0,1fr)_auto_auto_auto]
                        sm:gap-4
                        "
                      >
                        <div className="col-span-3 min-w-0 sm:col-span-1">
                          <a
                            className="truncate font-semibold text-blue-base"
                            href={`${frontendUrl}/${link.shortUrl}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {`${frontendUrl}/${link.shortUrl}`}
                          </a>

                          <p className="truncate text-sm text-gray-500">
                            {link.originalUrl}
                          </p>
                        </div>

                        <span className="whitespace-nowrap text-sm text-gray-500">
                          {link.accessCount} acessos
                        </span>

                        <button
                          type="button"
                          className="
                            flex
                            h-8
                            w-8
                            items-center
                            justify-center
                            rounded-md
                            bg-gray-200
                            transition-colors
                            hover:bg-gray-300
                          "
                          onClick={() => {
                            navigator.clipboard.writeText(
                              `${frontendUrl}/${link.shortUrl}`,
                            );
                          }}
                        >
                          <Icons.Copy className="size-4" />
                        </button>

                        <button
                          type="button"
                          className="
                            flex
                            h-8
                            w-8
                            items-center
                            justify-center
                            rounded-md
                            bg-gray-200
                            transition-colors
                            hover:bg-gray-300
                          "
                          onClick={() => handleDeleteLink(link.id)}
                        >
                          <Icons.Trash className="size-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </TableCard>
          </div>
        </div>
      </div>
    </main>
  );
}
