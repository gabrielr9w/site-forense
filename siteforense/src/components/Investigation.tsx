import { useMemo, useState } from "react";

type Suspect = {
  id: string;
  name: string;
  role: string;
  motive: string;
  alibi: string;
};

const SUSPECTS: Suspect[] = [
  {
    id: "marchand",
    name: "Henri Marchand",
    role: "Assistente de laboratório",
    motive: "Reiss descobriu que ele falsificava resultados de análise balística para um cliente privado.",
    alibi: "Diz ter passado a noite revisando lâminas no laboratório — sozinho.",
  },
  {
    id: "vasseur",
    name: "Mme. Clarisse Vasseur",
    role: "Viúva de um réu condenado",
    motive: "Culpa Reiss pela execução do marido, sentenciado por evidências balísticas.",
    alibi: "Afirma estar em um concerto em Genebra. Sem testemunhas próximas.",
  },
  {
    id: "bertillon",
    name: "Dr. Emil Bertillon",
    role: "Colega da Academia",
    motive: "Rivalidade acadêmica. Reiss publicaria estudo refutando seu método antropométrico.",
    alibi: "Jantar com a esposa, confirmado por empregada doméstica.",
  },
  {
    id: "kovacs",
    name: "Sargento Lazlo Kovacs",
    role: "Oficial da gendarmerie",
    motive: "Foi reprovado por Reiss em curso de fotografia forense. Carreira estagnada.",
    alibi: "De plantão na delegacia central — registro de ponto às 22h.",
  },
];

type Clue = {
  id: string;
  title: string;
  body: string;
  points: string;
};

const CLUES: Clue[] = [
  {
    id: "c1",
    title: "Pegada parcial no jardim",
    body: "Bota militar nº 43, com desgaste característico no calcanhar direito — típico de uniforme da gendarmerie.",
    points: "kovacs",
  },
  {
    id: "c2",
    title: "Fibra capilar sobre o colarinho",
    body: "Fio curto, grisalho, com vestígio de pomada masculina de cedro. Não pertence à vítima.",
    points: "kovacs",
  },
  {
    id: "c3",
    title: "Bilhete rasgado na lareira",
    body: "Letra manuscrita: '...nunca esquecerei o que fez à minha carreira. L.K.'",
    points: "kovacs",
  },
  {
    id: "c4",
    title: "Registro de ponto adulterado",
    body: "A assinatura das 22h na delegacia foi feita com tinta diferente da usada nas demais entradas da noite.",
    points: "kovacs",
  },
  {
    id: "c5",
    title: "Programa do concerto",
    body: "Ingresso de Mme. Vasseur foi efetivamente carimbado às 20h45 em Genebra.",
    points: "innocent-vasseur",
  },
  {
    id: "c6",
    title: "Lâminas do laboratório",
    body: "Marchand de fato estava no instituto: as datas dos slides confirmam atividade contínua entre 21h e 02h.",
    points: "innocent-marchand",
  },
];

const CORRECT = "kovacs";

export function Investigation() {
  const [revealed, setRevealed] = useState<Set<string>>(new Set());
  const [pick, setPick] = useState<string | null>(null);
  const [verdict, setVerdict] = useState<"correct" | "wrong" | null>(null);

  const score = useMemo(() => {
    let k = 0;
    revealed.forEach((id) => {
      const c = CLUES.find((x) => x.id === id);
      if (c?.points === CORRECT) k++;
    });
    return k;
  }, [revealed]);

  const toggle = (id: string) =>
    setRevealed((s) => {
      const n = new Set(s);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });

  const accuse = () => {
    if (!pick) return;
    setVerdict(pick === CORRECT ? "correct" : "wrong");
  };

  const reset = () => {
    setRevealed(new Set());
    setPick(null);
    setVerdict(null);
  };

  return (
    <section id="investigar" className="relative border-t border-border bg-card/30 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <header className="mb-12 max-w-2xl">
          <p className="text-stencil text-xs text-primary">Caso 1929 — Lausanne</p>
          <h2 className="mt-3 font-display text-5xl text-foreground md:text-6xl">
            O dossiê está aberto.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Examine cada evidência com atenção. Cada pista revela um traço de quem
            esteve no gabinete naquela noite. Quando estiver pronto, aponte o culpado.
          </p>
        </header>

        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          {/* CLUES */}
          <div>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-stencil text-xs text-muted-foreground">Evidências · {revealed.size}/{CLUES.length}</h3>
              <span className="text-stencil text-xs text-primary">Pistas relevantes: {score}</span>
            </div>
            <ul className="space-y-3">
              {CLUES.map((c, i) => {
                const open = revealed.has(c.id);
                return (
                  <li key={c.id}>
                    <button
                      onClick={() => toggle(c.id)}
                      className="w-full border border-border bg-background/60 p-5 text-left transition hover:border-primary"
                    >
                      <div className="flex items-baseline gap-3">
                        <span className="text-stencil text-[10px] text-primary">Nº {String(i + 1).padStart(2, "0")}</span>
                        <span className="font-display text-xl text-foreground">{c.title}</span>
                      </div>
                      {open ? (
                        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
                      ) : (
                        <p className="mt-3 text-xs text-stencil text-muted-foreground/60">— clique para examinar —</p>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* SUSPECTS */}
          <div>
            <h3 className="mb-4 text-stencil text-xs text-muted-foreground">Suspeitos</h3>
            <ul className="space-y-3">
              {SUSPECTS.map((s) => {
                const active = pick === s.id;
                return (
                  <li key={s.id}>
                    <button
                      onClick={() => { setPick(s.id); setVerdict(null); }}
                      className={`w-full border p-5 text-left transition ${
                        active
                          ? "border-primary bg-primary/5"
                          : "border-border bg-background/60 hover:border-primary/60"
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="font-display text-xl text-foreground">{s.name}</span>
                        <span className="text-stencil text-[10px] text-primary">{active ? "Acusado" : "Selecionar"}</span>
                      </div>
                      <p className="mt-1 text-xs text-stencil text-muted-foreground">{s.role}</p>
                      <p className="mt-3 text-sm text-muted-foreground"><span className="text-foreground">Motivo:</span> {s.motive}</p>
                      <p className="mt-1 text-sm text-muted-foreground"><span className="text-foreground">Álibi:</span> {s.alibi}</p>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                onClick={accuse}
                disabled={!pick}
                className="border border-primary bg-primary px-6 py-3 text-xs text-stencil text-primary-foreground transition hover:bg-transparent hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
              >
                Formalizar acusação
              </button>
              <button
                onClick={reset}
                className="text-xs text-stencil text-muted-foreground hover:text-primary"
              >
                Reabrir o caso
              </button>
            </div>

            {verdict && (
              <div
                className={`mt-6 border p-6 ${
                  verdict === "correct" ? "border-primary" : "border-destructive"
                }`}
              >
                {verdict === "correct" ? (
                  <>
                    <p className="text-stencil text-xs text-primary">Veredito — caso encerrado</p>
                    <h4 className="mt-2 font-display text-2xl text-foreground">
                      Sargento Lazlo Kovacs é o culpado.
                    </h4>
                    <p className="mt-3 text-sm text-muted-foreground">
                      A pegada da bota nº 43 cruzou com o fio capilar grisalho e a pomada de cedro,
                      ambos compatíveis com o uniforme e os hábitos do sargento. O bilhete assinado
                      "L.K." e a assinatura adulterada na delegacia confirmaram a tentativa de forjar
                      um álibi. Cada evidência, isolada, era apenas um sussurro. Reunidas, formaram a
                      confissão silenciosa do criminoso — exatamente como Reiss ensinou.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-stencil text-xs text-destructive">Veredito incorreto</p>
                    <h4 className="mt-2 font-display text-2xl text-foreground">
                      As evidências apontam para outra direção.
                    </h4>
                    <p className="mt-3 text-sm text-muted-foreground">
                      Releia as pistas. Pegadas, fibras, escrita e registros adulterados convergem
                      para uma única pessoa que tinha tanto motivo quanto oportunidade.
                    </p>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
