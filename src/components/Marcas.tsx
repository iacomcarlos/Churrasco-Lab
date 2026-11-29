"use client";
/* eslint-disable @next/next/no-img-element */
import { useRef } from "react";
import { marcas, type Marca } from "@/config/marcas";
import { TituloSecao } from "@/components/Pecas";
import { useRevelar } from "@/lib/revelar";
import { track } from "@/lib/analytics";

function Grade({ titulo, lista, grande }: { titulo: string; lista: Marca[]; grande?: boolean }) {
  if (!lista.length) return null;
  return (
    <div data-rev className="mt-9">
      <p className="espacado text-center text-[12.5px] font-bold text-ambar">{titulo}</p>
      <ul className="mx-auto mt-4 flex max-w-[980px] flex-wrap items-stretch justify-center gap-3">
        {lista.map((m) => {
          const caixa = `grid place-items-center rounded-[18px] bg-[#f4ece2] p-3 transition-transform duration-300 hover:-translate-y-1 ${grande ? "h-[104px] w-[164px] sm:h-[120px] sm:w-[200px]" : "h-[84px] w-[132px] sm:h-[96px] sm:w-[156px]"}`;
          const logo = <img src={m.logo} alt={m.nome} loading="lazy" className="max-h-full max-w-full object-contain" />;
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
      <TituloSecao frase="Quem faz acontecer" titulo="Apoiadores e expositores" apoio="Toque na marca para conhecer." />
      <Grade titulo="Apoiadores" lista={marcas.apoiadores} grande />
      <Grade titulo="Expositores" lista={marcas.expositores} />
    </section>
  );
}
