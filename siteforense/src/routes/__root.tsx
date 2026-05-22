import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="text-stencil text-xs text-primary">Dossier 404</p>
        <h1 className="mt-4 font-display text-6xl text-foreground">Arquivo perdido</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Este registro não consta nos arquivos do Instituto.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center justify-center border border-primary px-5 py-2 text-xs text-stencil text-primary hover:bg-primary hover:text-primary-foreground transition"
        >
          Voltar ao gabinete
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-3xl text-foreground">Falha na investigação</h1>
        <p className="mt-2 text-sm text-muted-foreground">Algo se perdeu entre as evidências.</p>
        <button
          onClick={() => { router.invalidate(); reset(); }}
          className="mt-6 border border-primary px-5 py-2 text-xs text-stencil text-primary hover:bg-primary hover:text-primary-foreground transition"
        >
          Tentar de novo
        </button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Dossiê Reiss — Investigação Forense" },
      { name: "description", content: "Quem matou Rudolph A. Reiss? Investigue as evidências e descubra o culpado em um minigame de criminalística." },
      { property: "og:title", content: "Dossiê Reiss — Investigação Forense" },
      { property: "og:description", content: "Quem matou Rudolph A. Reiss? Investigue as evidências e descubra o culpado em um minigame de criminalística." },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: "Dossiê Reiss — Investigação Forense" },
      { name: "twitter:description", content: "Quem matou Rudolph A. Reiss? Investigue as evidências e descubra o culpado em um minigame de criminalística." },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head><HeadContent /></head>
      <body className="grain">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
