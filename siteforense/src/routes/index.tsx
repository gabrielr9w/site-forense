import { createFileRoute } from "@tanstack/react-router";
import crimeDesk from "@/assets/crime-desk.jpg";
import reissPortrait from "@/assets/reiss-portrait.jpg";
import { Investigation } from "@/components/Investigation";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Dossiê Reiss — Quem matou o pai da criminalística?" },
      { name: "description", content: "Investigue o assassinato de Rudolph A. Reiss. Examine pistas forenses e descubra o culpado neste minigame de investigação." },
      { property: "og:title", content: "Dossiê Reiss — Investigação Forense" },
      { property: "og:description", content: "Pegadas, fibras, balística. Resolva o caso usando os métodos do próprio Reiss." },
      { property: "og:image", content: crimeDesk },
      { property: "twitter:image", content: crimeDesk },
    ],
  }),
});

function Index() {
  return (
    <main className="min-h-screen text-foreground">
      {/* NAV */}
      <header className="fixed top-0 z-40 w-full border-b border-border/60 bg-background/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#topo" className="flex items-baseline gap-3">
            <span className="text-stencil text-xs text-primary">Inst. Reiss</span>
            <span className="hidden font-display text-sm text-muted-foreground md:inline">
              Arquivo de Criminalística
            </span>
          </a>
          <nav className="flex gap-6 text-stencil text-[11px] text-muted-foreground">
            <a href="#historia" className="hover:text-primary">História</a>
            <a href="#metodo" className="hover:text-primary">Método</a>
            <a href="#investigar" className="hover:text-primary">Investigar</a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section id="topo" className="relative flex min-h-screen items-end overflow-hidden pb-20 pt-32">
        <img
          src={crimeDesk}
          alt="Mesa de investigação com lupa, impressões digitais e fotografias antigas"
          width={1920}
          height={1080}
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/30" />
        <div className="relative mx-auto w-full max-w-6xl px-6">
          <p className="text-stencil text-xs text-primary">Confidencial · Dossiê 1929</p>
          <h1 className="mt-6 max-w-4xl font-display text-6xl leading-[0.95] text-foreground md:text-8xl">
            Quem matou<br />
            <span className="italic text-primary">Rudolph A. Reiss?</span>
          </h1>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground">
            Na noite de 8 de agosto, o pai da criminalística moderna foi encontrado morto
            em seu próprio gabinete. As pistas estão sobre a mesa. O culpado, entre nós.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#investigar"
              className="border border-primary bg-primary px-7 py-3 text-xs text-stencil text-primary-foreground transition hover:bg-transparent hover:text-primary"
            >
              Abrir investigação
            </a>
            <a
              href="#historia"
              className="text-xs text-stencil text-muted-foreground hover:text-primary"
            >
              Quem era a vítima ↓
            </a>
          </div>
        </div>
      </section>

      {/* HISTORY */}
      <section id="historia" className="relative border-t border-border py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <div className="relative border border-border">
              <img
                src={reissPortrait}
                alt="Retrato sépia de Rudolph Archibald Reiss"
                width={800}
                height={1000}
                loading="lazy"
                className="w-full grayscale"
              />
              <div className="border-t border-border bg-background p-4">
                <p className="text-stencil text-[10px] text-primary">Arquivo Fotográfico</p>
                <p className="mt-1 font-display text-lg">R. A. Reiss · c. 1920</p>
              </div>
            </div>
          </div>
          <div>
            <p className="text-stencil text-xs text-primary">Perfil da vítima</p>
            <h2 className="mt-3 font-display text-5xl text-foreground md:text-6xl">
              O homem que ensinou o crime a falar.
            </h2>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground">
              <p>
                <span className="text-foreground">Rudolph Archibald Reiss</span> nasceu em 1875,
                em Hechtsberg, Alemanha. Químico de formação, mudou-se para a Suíça e fundou,
                em 1909, o primeiro instituto universitário do mundo dedicado à
                <span className="text-foreground"> ciência policial</span> — na Universidade de Lausanne.
              </p>
              <p>
                Reiss acreditava que cada criminoso deixa uma assinatura invisível: uma fibra,
                uma pegada, um borrão de tinta. Sistematizou a fotografia forense, a
                identificação por impressões digitais e o estudo de manchas de sangue,
                transformando a intuição do detetive em um método rigoroso.
              </p>
              <p>
                Durante a Primeira Guerra, documentou crimes de guerra nos Bálcãs com a mesma
                disciplina científica. Morreu em Belgrado, em 1929 — oficialmente, de causas
                naturais. Este dossiê propõe outra hipótese.
              </p>
            </div>

            <div className="divider-classified my-10" />

            <dl className="grid grid-cols-2 gap-6 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-stencil text-[10px] text-primary">Nascimento</dt>
                <dd className="mt-1 font-display text-xl">1875</dd>
              </div>
              <div>
                <dt className="text-stencil text-[10px] text-primary">Instituto</dt>
                <dd className="mt-1 font-display text-xl">Lausanne, 1909</dd>
              </div>
              <div>
                <dt className="text-stencil text-[10px] text-primary">Campo</dt>
                <dd className="mt-1 font-display text-xl">Criminalística</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* METHOD */}
      <section id="metodo" className="relative border-t border-border bg-card/20 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="text-stencil text-xs text-primary">Manual do investigador</p>
            <h2 className="mt-3 font-display text-5xl text-foreground md:text-6xl">
              Como funciona uma investigação forense.
            </h2>
            <p className="mt-4 text-muted-foreground">
              A criminalística trata o local do crime como um documento. Tudo que foi
              tocado, pisado ou respirado deixa um vestígio que pode ser lido — desde
              que se saiba a gramática.
            </p>
          </div>

          <ol className="mt-14 grid gap-px bg-border md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                n: "01",
                t: "Preservação da cena",
                d: "Isolar o local, fotografar antes de tocar e registrar a posição de cada objeto. O contexto vale tanto quanto a evidência.",
              },
              {
                n: "02",
                t: "Coleta de vestígios",
                d: "Recolher impressões digitais, fibras, cabelos, manchas e pegadas com instrumentos esterilizados. Cada peça vai a um envelope numerado.",
              },
              {
                n: "03",
                t: "Análise laboratorial",
                d: "Microscopia, balística, química e biologia comparam os vestígios com bancos de referência. Aqui o silêncio começa a falar.",
              },
              {
                n: "04",
                t: "Reconstrução",
                d: "Cruzar evidência, motivo e oportunidade. A verdade emerge quando todas as linhas convergem em uma única pessoa.",
              },
            ].map((s) => (
              <li key={s.n} className="bg-background p-7">
                <p className="font-display text-4xl text-primary">{s.n}</p>
                <h3 className="mt-4 font-display text-2xl text-foreground">{s.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
              </li>
            ))}
          </ol>

          <p className="mt-10 max-w-2xl text-sm italic text-muted-foreground">
            "O criminoso deixa sempre algo na cena e leva sempre algo dela." —
            princípio de Locard, contemporâneo e amigo de Reiss.
          </p>
        </div>
      </section>

      {/* MINIGAME */}
      <Investigation />

      {/* FOOTER */}
      <footer className="border-t border-border py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-6 text-xs text-stencil text-muted-foreground md:flex-row md:items-center">
          <p>Instituto Reiss · Arquivo de Criminalística</p>
          <p>Caso fictício inspirado em fatos históricos · 1929 / 2026</p>
        </div>
      </footer>
    </main>
  );
}
