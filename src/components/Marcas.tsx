"use client";
/* eslint-disable @next/next/no-img-element */
import { useRef } from "react";
import { ArrowRight, Store } from "lucide-react";
import { marcas, type Marca } from "@/config/marcas";
import { expositores as cfg } from "@/config/expositores";
import { TituloSecao } from "@/components/Pecas";
import { useRevelar } from "@/lib/revelar";
import { track } from "@/lib/analytics";

function Grade({ titulo, lista, grande }: { titulo: string; lista: Marca[]; grande?: boolean }) {
  if (!lista.length) return null;
  return (
    <div data-rev className="mt-9">
      {titulo && <p className="espacado text-center text-[12.5px] font-bold text-ambar">{titulo}</p>}
      <ul className="mx-auto mt-4 flex max-w-[980px] flex-wrap items-stretch justify-center gap-3">
        {lista.map((m) => {
          const caixa = `grid place-items-center rounded-[18px] bg-white p-3.5 transition-transform duration-300 hover:-translate-y-1 ${grande ? "h-[112px] w-[150px] sm:h-[136px] sm:w-[210px]" : "h-[84px] w-[132px] sm:h-[96px] sm:w-[156px]"}`;
          const logo = <img src={m.logo} alt={m.nome} loading="lazy" className="size-full min-h-0 object-contain" />;
          return (
            <li key={m.nome}>
              {m.link ? (
                <a href={m.link} target="_blank" rel="noopener noreferrer" aria-label={`${m.nome} (abre em outra aba)`} onClick={() => track("marca_click", { marca: m.nome })} className={caixa}>
                  {logo}
                </a>
              ) : (
                <span className={caixa}>{logo}</span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Logos de apoiadores e expositores, clicáveis. Some sozinha enquanto não houver marcas cadastradas. */
export function Marcas() {
  const root = useRef<HTMLElement>(null);
  useRevelar(root);
  if (!marcas.apoiadores.length && !marcas.expositores.length) return null;
  return (
    <section id="marcas" ref={root} className="relative px-5 py-16 sm:py-20">
      <TituloSecao
        frase="Quem faz acontecer"
        titulo="Patrocinadores e expositores"
        apoio={[...marcas.apoiadores, ...marcas.expositores].some((m) => m.link) ? "Toque na marca para conhecer." : undefined}
      />
      <Grade titulo="Patrocinadores" lista={marcas.apoiadores} grande />
      {!marcas.expositores.length && (
        <div data-rev className="mx-auto mt-10 max-w-[620px] rounded-[24px] border-[1.5px] border-dashed border-brasa/70 bg-brasa/10 px-6 py-7 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-brasa px-4 py-1.5 text-[12px] font-extrabold tracking-[0.14em] text-tinta uppercase">
            <Store className="size-4" strokeWidth={2.4} aria-hidden /> Expositores · em breve
          </span>
          <p className="titulo mt-4 text-[clamp(20px,5.6vw,27px)] leading-[1.15]">
            As marcas confirmadas aparecem aqui em <span className="text-ambar">{cfg.periodo.resultadoTexto}</span>
          </p>
          <p className="mt-2 text-[14.5px] leading-[1.5] text-suave">Depois do resultado das inscrições. Quer estar entre elas?</p>
          <a href="/expositores" className="btn btn-linha btn-sm mt-5">
            Seja um expositor <ArrowRight className="size-4" strokeWidth={2.6} aria-hidden />
          </a>
        </div>
      )}
      <Grade titulo="Expositores" lista={marcas.expositores} />
    </section>
  );
}
