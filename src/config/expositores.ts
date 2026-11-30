/**
 * CREDENCIAMENTO DE EXPOSITORES · textos e opções do formulário.
 *
 * As atividades admitidas e a lista de informações pedidas (itens "a" a "l") vêm das regras
 * enviadas pela organização em 27/11/2026. As OPÇÕES das listas (forma de organização, tempo de
 * atuação, meios de pagamento e necessidades) foram sugeridas por nós para facilitar o
 * preenchimento no celular: troque aqui se o regulamento definir outras.
 *
 * Os pedidos são gravados na tabela `churrascolab_expositores` (Supabase) e os arquivos vão para
 * o bucket privado `churrascolab-expositores`. Quem vê tudo isso é a área restrita (/admin).
 */
export const expositores = {
  tabela: "churrascolab_expositores",
  bucket: "churrascolab-expositores",
  funcaoArquivo: "churrascolab-arquivo",

  /**
   * PERÍODO DAS INSCRIÇÕES (horário de Brasília). O site abre e fecha o formulário sozinho e o
   * banco recusa envios fora do período. Plano de Trabalho, item 1.3: inscrições de 02 a 05/12/2026.
   * A organização pediu em 29/11/2026 para fechar às 23h59 do dia 5 (o documento cita 18h).
   * Se mudar aqui, mude também a regra do banco (política da tabela churrascolab_expositores).
   */
  periodo: {
    abre: "2026-12-02T00:00:00-03:00",
    fecha: "2026-12-06T00:00:00-03:00",
    texto: "de 2 a 5 de dezembro",
    abreTexto: "2 de dezembro",
    fechaTexto: "23h59 do dia 5 de dezembro",
    resultadoTexto: "7 de dezembro",
  },
  /** Categoria de participação de quem se inscreve pelo site (vai para a planilha). */
  categoria: "Churrasco e gastronomia",
  vagas: "São 15 estandes para empreendimentos de churrasco e gastronomia. A participação é gratuita. Os espaços da Economia Solidária são preenchidos por indicação da SEDET/DF e não passam por este formulário.",

  titulo: "Credenciamento de expositores",
  chamada: "Quer expor no Churrasco LAB Brasília? Preencha o formulário e a organização entra em contato.",
  /** Texto das regras, como enviado pela organização. */
  admitidas:
    "Serão admitidas atividades relacionadas à produção e comercialização de alimentos preparados, carnes, acompanhamentos, temperos, molhos, conservas, hortaliças, produtos agroalimentares, utensílios, acessórios e artesanato associado ao preparo, ao serviço ou à experiência gastronômica.",

  atividades: ["Alimentos preparados", "Carnes", "Acompanhamentos", "Temperos", "Molhos", "Conservas", "Hortaliças", "Produtos agroalimentares", "Utensílios", "Acessórios", "Artesanato ligado à gastronomia"],
  organizacoes: ["MEI (microempreendedor individual)", "Microempresa ou empresa", "Cooperativa", "Associação", "Grupo ou coletivo informal", "Produtor(a) individual ou autônomo(a)", "Outra"],
  tempos: ["Menos de 1 ano", "De 1 a 3 anos", "De 3 a 5 anos", "Mais de 5 anos"],
  pagamentos: ["Pix", "Dinheiro", "Cartão de débito", "Cartão de crédito"],
  necessidades: ["Energia elétrica", "Ponto de água", "Refrigeração", "Armazenamento"],

  /** Arquivos: fotos, catálogo ou portfólio. Os mesmos limites valem no banco. */
  arquivos: { maximo: 5, tamanhoMb: 5, tipos: ["image/jpeg", "image/png", "image/webp", "application/pdf"], aceitar: "image/jpeg,image/png,image/webp,application/pdf" },

  declaracao: "Declaro que as informações são verdadeiras e que estou ciente das condições de participação do Churrasco LAB Brasília 2026.",
  privacidade: "Ao enviar, você autoriza a organização do evento a usar estes dados para analisar o credenciamento e entrar em contato.",
  sucesso: "Recebemos o seu pedido de credenciamento. A organização vai analisar e entrar em contato pelo WhatsApp informado.",
} as const;

/** Em que momento as inscrições estão agora (pelo relógio de quem abre o site). */
export const faseInscricoes = (): "antes" | "aberto" | "depois" => {
  const agora = Date.now();
  return agora < Date.parse(expositores.periodo.abre) ? "antes" : agora >= Date.parse(expositores.periodo.fecha) ? "depois" : "aberto";
};
