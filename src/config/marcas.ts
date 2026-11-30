/**
 * APOIADORES (patrocinadores) E EXPOSITORES · logos clicáveis na página principal.
 *
 * Para divulgar uma marca: salve a logo em `public/marcas/` (PNG com fundo transparente ou branco,
 * ou WebP) e acrescente uma linha na lista certa. O clique leva ao Instagram (ou site) da marca.
 * Enquanto as duas listas estiverem vazias, a seção não aparece no site.
 *
 * Exemplo:
 *   { nome: "Casa da Brasa", logo: "/marcas/casa-da-brasa.png", link: "https://www.instagram.com/casadabrasa/" },
 */
export type Marca = { nome: string; logo: string; link?: string };

export const marcas: { apoiadores: Marca[]; expositores: Marca[] } = {
  apoiadores: [
    { nome: "Okarvão · Carvão vegetal de eucalipto", logo: "/marcas/okarvao.png" },
    { nome: "JHP Agroflorestal", logo: "/marcas/jhp-agroflorestal.png" },
    { nome: "Total Serv · Cozinhas profissionais", logo: "/marcas/total-serv.png" },
  ],
  expositores: [],
};
