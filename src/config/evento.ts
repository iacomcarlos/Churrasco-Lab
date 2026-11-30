/**
 * CHURRASCO LAB BRASÍLIA 2026 · conteúdo oficial do site.
 * Tudo o que aparece na página sai deste arquivo: datas, local, programação,
 * profissionais e textos. Para atualizar, edite aqui e gere o site de novo.
 *
 * Regra: só informação confirmada pela organização. Campo sem dado fica vazio
 * e a interface esconde o elemento.
 */

/** Endereço oficial do site (domínio comprado pela organização). */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://churrascolabbsb.com.br").replace(/\/$/, "");

/** Datas: o evento foi adiado de 27 e 28/11 para 11 e 12/12/2026 (aviso da organização em 27/11/2026). */
export const evento = {
  nome: "Churrasco LAB Brasília 2026",
  nomeCurto: "Churrasco LAB Brasília",
  conceito: "Do fogo ao negócio",
  datasTexto: "11 e 12 de dezembro",
  /** As duas partes da data, para os títulos grandes. */
  diasNumeros: "11 e 12",
  mesTexto: "de dezembro",
  datasCurtas: "11 e 12 de dez",
  ano: 2026,
  inicio: "2026-12-11",
  fim: "2026-12-12",
  entrada: "Entrada gratuita",
  local: {
    nome: "Praça da Bíblia",
    bairro: "Ceilândia",
    uf: "Distrito Federal",
    ufSigla: "DF",
    /** Texto usado na busca do aplicativo de mapas (sem número, CEP ou complemento inventado). */
    buscaMapa: "Praça da Bíblia, Ceilândia, Brasília - DF",
  },
  titulo: "Churrasco LAB Brasília 2026 | 11 e 12 de Dezembro",
  descricao:
    "O Churrasco LAB Brasília acontece nos dias 11 e 12 de dezembro, na Praça da Bíblia, em Ceilândia. Entrada gratuita. Confira a programação das aulas-show.",
  /** Realização confirmada pela organização em 21/11/2026 (régua oficial enviada). */
  realizacao: { nome: "Humanidade Diversificada e Unida", sigla: "HDU" },
  parceria: { nome: "Secretaria de Desenvolvimento Econômico, Trabalho e Renda", governo: "GDF" },
  /** Título do bloco ("Apoio") escolhido por nós; troque aqui se a organização preferir outro. */
  apoio: { titulo: "Apoio", nome: "Fórum de Economia Solidária do Distrito Federal e Entorno (FESDFE)" },
} as const;

/* ───────────────── Profissionais ───────────────── */

export type Profissional = {
  id: string;
  /** Nome como aparece na programação oficial. */
  nome: string;
  /** Identificação associada (entre parênteses na programação). */
  marca?: string;
  /** Nome completo, quando informado no material enviado pelo próprio profissional. */
  nomeCompleto?: string;
  /** Foto oficial enviada pela organização (sem foto, o card é tipográfico). */
  foto?: string;
  fotoMini?: string;
  /** Ponto de foco da foto no recorte (CSS object-position). */
  foco?: string;
  /** Resumo extraído do currículo enviado. Sem currículo, fica vazio. */
  bio?: string[];
};

export const profissionais: Profissional[] = [
  {
    id: "jose",
    nome: "José",
    marca: "Molotov",
    nomeCompleto: "José Domingos de Aguiar",
    foto: "/profissionais/jose.webp",
    fotoMini: "/profissionais/jose-mini.webp",
    foco: "50% 12%",
    bio: [
      "Psicólogo de formação e cozinheiro autodidata desde 2018. Em 2019 entrou como sócio em uma hamburgueria e, em 2020, em um bar, onde passou a trabalhar com hambúrguer na brasa.",
      "Em 2023 fundou a Punk Pickles, primeira empresa de conservas de Brasília, e abriu a Mal Feito Lanches, especializada em smash burger (empresas das quais não faz mais parte).",
      "No fim de 2024 fundou a Molotov, especializada em chili oil, que no fim de 2025 virou também restaurante, onde serve hambúrguer na brasa. Participou de eventos como Brasas, Chefs do Fogo e Hamburgada Super Quadra Bar.",
    ],
  },
  {
    id: "jonathan",
    nome: "Jonathan Nobre",
    foto: "/profissionais/jonathan.webp",
    fotoMini: "/profissionais/jonathan-mini.webp",
    foco: "50% 12%",
    bio: [
      "Chef, empreendedor e gestor de restaurantes, com mais de 8 anos de experiência no Brasil e nos Estados Unidos.",
      "Fundador do Alecrim Smokehouse, em Brasília. Especialista em American BBQ, churrasco brasileiro e parrilla argentina, com experiência em gestão, desenvolvimento de negócios, controle de custos e liderança de equipes.",
    ],
  },
  {
    id: "jefferson",
    nome: "Jefferson",
    marca: "Braseiro 61",
    nomeCompleto: "Jefferson Faustino",
    foto: "/profissionais/jefferson.webp",
    fotoMini: "/profissionais/jefferson-mini.webp",
    foco: "50% 12%",
    bio: [
      "À frente do Braseiro61, une o domínio do fogo, a técnica do churrasco e a valorização das raízes da comida caipira.",
      "Em Brasília, atua também como churrasqueiro e mentor, formando novos profissionais em experiências práticas, workshops e vivências à beira do fogo.",
    ],
  },
  {
    id: "gabrielle",
    nome: "Gabrielle",
    marca: "Rusticano",
    foto: "/profissionais/gabrielle.webp",
    fotoMini: "/profissionais/gabrielle-mini.webp",
    foco: "50% 12%",
    bio: [
      "Formada em Administração de Empresas, decidiu empreender junto com o esposo e construir a própria hamburgueria do zero, mesmo sem recursos e sem experiência no ramo.",
      "Responsável pela administração do negócio, ajudou a estruturar, organizar e fazer crescer a empresa, que está em funcionamento há sete anos.",
    ],
  },
  {
    id: "pedro",
    nome: "Pedro",
    marca: "061 bbq",
    nomeCompleto: "Pedro Henrique",
    foto: "/profissionais/pedro.webp",
    fotoMini: "/profissionais/pedro-mini.webp",
    foco: "50% 12%",
    bio: [
      "Formado em Administração de Empresas, começou na cozinha em 2015. Em 2018 conheceu o American Barbecue, aprofundou os estudos e, no fim daquele ano, fundou o 061bbq junto com a esposa.",
      "Hoje tem um ponto de vendas de rua em Águas Claras, é sócio proprietário da unidade de Vicente Pires e participa de grandes eventos e serviços de buffet.",
    ],
  },
  {
    id: "andrey",
    nome: "Andrey Angelim",
    foto: "/profissionais/andrey.webp",
    fotoMini: "/profissionais/andrey-mini.webp",
    foco: "50% 12%",
    bio: [
      "Cozinheiro e chef de cozinha formado pelo IESB, em Brasília. São 10 anos de cozinha profissional, sempre com a carne no centro: churrasco, parrilla e cozinha de fogo.",
      "Desde 2021 está à frente da cozinha da Fazenda Churrascada Brasília. Também se dedica ao ensino, com aulas para iniciantes e profissionais, e à consultoria para restaurantes.",
    ],
  },
];

export const profissionalPorId = (id: string) => profissionais.find((p) => p.id === id)!;

/** "José (Molotov)", "Andrey Angelim" ... exatamente como na programação oficial. */
export const nomeNaProgramacao = (p: Profissional) => (p.marca ? `${p.nome} (${p.marca})` : p.nome);

/* ───────────────── Programação oficial das aulas-show ───────────────── */

/** `horario` = funcionamento do evento no dia (planta do evento, versão 6, enviada em 27/11/2026). */
export type Dia = { id: string; data: string; rotulo: string; semana: string; semanaCurta: string; diaMes: string; horario: string };

export const dias: Dia[] = [
  { id: "sexta", data: "2026-12-11", rotulo: "11 DEZ", semana: "Sexta-feira", semanaCurta: "Sexta", diaMes: "11/12", horario: "18h às 22h" },
  { id: "sabado", data: "2026-12-12", rotulo: "12 DEZ", semana: "Sábado", semanaCurta: "Sábado", diaMes: "12/12", horario: "11h às 22h" },
];

export type Aula = {
  id: string;
  numero: number;
  /** Data no formato AAAA-MM-DD (horário de Brasília). */
  data: string;
  /** Horários no formato HH:MM (horário de Brasília). */
  inicio: string;
  fim: string;
  tema: string;
  profissional: string;
  /** Link de inscrição específico da aula, se um dia existir. Vazio = usa a inscrição geral do site. */
  linkInscricao?: string;
};

export const aulas: Aula[] = [
  { id: "burger", numero: 1, data: "2026-12-11", inicio: "18:30", fim: "19:45", tema: "Burger", profissional: "jose" },
  { id: "tendencias", numero: 2, data: "2026-12-11", inicio: "20:00", fim: "21:15", tema: "Tendências do mercado", profissional: "jonathan" },
  { id: "fogo-de-chao", numero: 3, data: "2026-12-12", inicio: "12:30", fim: "13:45", tema: "Fogo de chão", profissional: "jefferson" },
  { id: "empreendedorismo", numero: 4, data: "2026-12-12", inicio: "14:15", fim: "15:30", tema: "Empreendedorismo na gastronomia", profissional: "gabrielle" },
  { id: "defumacao", numero: 5, data: "2026-12-12", inicio: "16:00", fim: "17:15", tema: "Defumação", profissional: "pedro" },
  { id: "tecnicas-de-grelha", numero: 6, data: "2026-12-12", inicio: "17:45", fim: "19:00", tema: "Técnicas de grelha", profissional: "andrey" },
];

export const aulasDoDia = (data: string) => aulas.filter((a) => a.data === data);
export const aulaDoProfissional = (id: string) => aulas.find((a) => a.profissional === id);
export const diaDaAula = (a: Aula) => dias.find((d) => d.data === a.data)!;
export const dois = (n: number) => String(n).padStart(2, "0");
/** "18:30" → "18h30" */
export const hora = (h: string) => h.replace(":", "h");

/* ───────────────── Navegação e links ───────────────── */

export const menu = [
  { id: "aulas", texto: "Aulas-show" },
  { id: "local", texto: "Local" },
] as const;

const q = encodeURIComponent(evento.local.buscaMapa);
export const links = {
  /** Abre o aplicativo de mapas com a rota até a praça. */
  comoChegar: `https://www.google.com/maps/dir/?api=1&destination=${q}`,
  mapaEmbed: `https://www.google.com/maps?q=${q}&z=16&output=embed`,
};

/* ───────────────── Textos (curtos, para entender sem precisar ler muito) ───────────────── */

export const textos = {
  /** Seção "Sobre o evento": texto enviado pela organização em 22/11/2026, encurtado. */
  sobre: {
    frase: "Sobre o evento",
    titulo: "O que é o Churrasco LAB?",
    chamada: "Muito mais que um evento de churrasco. Uma experiência que une sabor, conhecimento e oportunidades.",
    paragrafos: [
      "Um evento gratuito que reúne gastronomia, capacitação profissional e empreendedorismo para quem é apaixonado pelo universo do churrasco.",
      "Em dois dias, você aprende com chefs e pitmasters, acompanha aulas-show, descobre novas técnicas e conhece caminhos para transformar a paixão pelo churrasco em fonte de renda.",
      "O evento também valoriza o empreendedorismo, incentiva a qualificação profissional e fortalece a economia local.",
    ],
    fecho: "Aqui, o churrasco vai muito além da brasa: é aprendizado, conexão e transformação!",
    /** Números e atrações do flyer oficial da 2ª edição (Instagram @churrascolab). */
    atracoes: [
      { id: "aulas", n: "6", titulo: "Aulas-show", texto: "com pitmasters no palco" },
      { id: "paineis", n: "2", titulo: "Painéis", texto: "de conversa" },
      { id: "estandes", n: "26", titulo: "Estandes", texto: "15 do churrasco + 11 de economia solidária" },
      { id: "praca", n: "", titulo: "Praça de alimentação", texto: "churrasco assado na hora" },
      { id: "podcast", n: "", titulo: "Estúdio de podcast", texto: "" },
      { id: "shows", n: "", titulo: "Shows locais + DJ", texto: "" },
    ],
    /** Fotos da edição passada, publicadas no Instagram oficial. */
    fotos: [
      { src: "/sobre/foto-acougue.webp", alt: "Açougueiro apresenta um corte de carne durante aula na edição passada" },
      { src: "/sobre/foto-corte.webp", alt: "Profissional prepara cortes de carne na bancada" },
      { src: "/sobre/foto-aula.webp", alt: "Participante acompanha uma demonstração ao lado da grelha" },
      { src: "/sobre/foto-facas.webp", alt: "Facas artesanais expostas em um estande" },
      { src: "/sobre/foto-bebidas.webp", alt: "Garrafas expostas em um estande de produtores" },
    ],
    instagram: "https://www.instagram.com/churrascolab/",
  },
  /**
   * Site imersivo: frase da abertura e os espaços do mapa 3D.
   * Os espaços, as medidas e as quantidades vêm da planta baixa preliminar (versão 6) enviada pela
   * organização em 27/11/2026 (cópia em materiais/planta). A posição de cada um na maquete fica em
   * src/components/imersivo/cena3d.ts. Sem foto oficial, o campo `img` fica vazio.
   */
  imersivo: {
    manifesto: "Muito mais que um evento de churrasco. Uma experiência que une sabor, conhecimento e oportunidades.",
    mapaAviso: "Maquete feita a partir da planta preliminar do evento (versão 7). A disposição dos espaços ainda pode mudar até a montagem. Fotos da edição passada.",
    espacos: [
      { id: "palco", titulo: "Palco das aulas-show", n: "6", texto: "Palco de 8 × 6 m para as seis aulas-show e os painéis de conversa, com plateia de 54 lugares.", img: "/espacos/palco.webp", acao: "aulas" },
      { id: "arena", titulo: "Arena do fogo de chão", n: "", texto: "Arena de 6,5 × 5 m para a aula-show de fogo de chão, dentro do gradil e com o público em volta.", img: "/espacos/arena.webp", acao: "" },
      { id: "churrasco", titulo: "Setor Churrasco", n: "15", texto: "Quinze expositores do universo do churrasco (C1 a C15): treze estandes de 2 × 3 m e dois duplos de 6 × 2 m.", img: "/espacos/churrasco.webp", acao: "expositores" },
      { id: "solidaria", titulo: "Economia Solidária", n: "11", texto: "Onze expositores de economia solidária (E1 a E11), com produtores e empreendedores locais, em estandes de 2 × 3 m.", img: "/espacos/solidaria.webp", acao: "expositores" },
      { id: "praca", titulo: "Praça de alimentação", n: "5", texto: "Cinco pontos de 3 × 3 m com churrasco assado na hora (Alim. 1 a 5) e dez mesas com quatro cadeiras.", img: "/espacos/praca.webp", acao: "" },
      { id: "bares", titulo: "Bares", n: "2", texto: "Dois bares de 4 × 4 m com balcão em volta: o Bar 1, sem álcool (água, refrigerante e energético), na praça de alimentação, e o Bar 2, da B2 Drinks, do lado direito.", img: "/espacos/bares.webp", acao: "" },
      { id: "podcast", titulo: "Estúdio de podcast", n: "", texto: "Estúdio em aquário de vidro de 4 × 4 m, visível para quem chega.", img: "/espacos/podcast.webp", acao: "" },
      { id: "insta", titulo: "Espaço instagramável", n: "", texto: "Cenografia de 5 × 2 m para fotos, no centro da tenda, com área livre na frente.", img: "", acao: "" },
      { id: "brinquedoteca", titulo: "Brinquedoteca", n: "", texto: "Espaço de 6 × 4 m (24 m²) para as crianças, longe do fogo, das churrasqueiras e dos bares.", img: "", acao: "" },
      { id: "entrada", titulo: "Entrada e credenciamento", n: "", texto: "Entrada de 20 m pelo lado do estacionamento, com pórtico cenográfico e credenciamento ao lado. Os banheiros ficam do lado de fora, à direita da tenda, com acesso pela saída lateral.", img: "/espacos/entrada.webp", acao: "" },
    ],
  },
  privacidade: "Ao se inscrever, você autoriza a organização do evento a usar seus dados para registrar a inscrição e enviar avisos.",
  compartilhar: () =>
    `Churrasco LAB Brasília 2026 🔥\n11 e 12 de dezembro, na Praça da Bíblia, em Ceilândia.\nEntrada gratuita, com aulas-show.\nInscreva-se: ${SITE_URL}`,
};
