"use client";
import { useEffect, useState } from "react";
import { ArrowRight, CalendarClock, Store } from "lucide-react";
import { expositores, faseInscricoes } from "@/config/expositores";

/**
 * CHAMAMENTO DOS EXPOSITORES, em destaque na página principal: mostra a data em que as inscrições
 * abrem, avisa quando estão abertas e leva ao formulário. Depois do prazo, vira um aviso discreto.
 */
export function ChamadaExpositores() {
  const [fase, setFase] = useState<"antes" | "aberto" | "depois">("antes");
  useEffect(() => {
    const ver = () => setFase(faseInscricoes());
    ver();
    const t = setInterval(ver, 30000);
    return () => clearInterval(t);
  }, []);
  const p = expositores.periodo;
  const aberto = fase === "aberto";

  if (fase === "depois")
    return (
      <section aria-label={expositores.titulo} className="relative px-5 py-6">
        <p className="cartao mx-auto max-w-[720px] px-6 py-5 text-center text-[14.5px] text-suave">
          <strong className="font-bold text-texto">Chamamento de expositores encerrado.</strong> O resultado sai em {p.resultadoTexto}.
        </p>
      </section>
    );

  return (
    <section id="expositores" aria-label={expositores.titulo} className="relative px-5 py-10 sm:py-14">
      <div className="relative mx-auto max-w-[760px] overflow-hidden rounded-[28px] border-[1.5px] border-brasa/80 bg-[radial-gradient(120%_120%_at_50%_0%,rgb(196_62_12/0.34),rgb(196_62_12/0.08)_60%)] px-6 py-9 text-center shadow-[0_24px_70px_-30px_rgb(244_122_18/0.7)] sm:px-10 sm:py-11">
        <span className="inline-flex items-center gap-2 rounded-full bg-brasa px-4 py-1.5 text-[12px] font-extrabold tracking-[0.14em] text-tinta uppercase">
          {aberto ? <span aria-hidden className="size-2 rounded-full bg-tinta" style={{ animation: "pulso 1.6s ease-out infinite" }} /> : <CalendarClock className="size-4" strokeWidth={2.4} aria-hidden />}
          {aberto ? "Inscrições abertas" : "Em breve · inscrições abertas"}
        </span>
        <h2 className="titulo mt-5 text-[clamp(27px,8vw,42px)] leading-[1.04]">
          Chamamento de <span className="text-ambar">expositores</span>
        </h2>
        <p className="mt-3 text-[clamp(17px,4.8vw,21px)] leading-snug font-bold">
          {aberto ? (
            <>
              Inscreva o seu empreendimento até as <span className="text-ambar">{p.fechaTexto}</span>
            </>
          ) : (
            <>
              Inscrições <span className="text-ambar">{p.texto}</span>
            </>
          )}
        </p>
        <p className="mx-auto mt-3 flex max-w-[520px] items-start justify-center gap-2 text-[14.5px] leading-[1.5] text-suave">
          <Store className="mt-0.5 size-[18px] shrink-0 text-brasa" aria-hidden />
          <span>15 estandes para empreendimentos de churrasco e gastronomia. Participação gratuita, com inscrição aqui pelo site.</span>
        </p>
        <a href="/expositores" className="btn btn-brasa mx-auto mt-7 w-full max-w-[380px]">
          {aberto ? "Fazer a inscrição" : "Ver como participar"} <ArrowRight className="size-5" strokeWidth={2.8} aria-hidden />
        </a>
      </div>
    </section>
  );
}
