// Caso 33 — Helena Gomes. Conteúdo do celular simulado.
//
// ⚠️ SOMENTE SERVIDOR: este arquivo só pode ser importado por src/lib/case-api.ts.
// Nunca importe ele em componentes — senão o código e as pistas voltam a ficar
// visíveis no navegador. Os componentes recebem o conteúdo via useCase().
//
// As imagens ficam em public/m/<pasta-secreta>/ — o endereço só é revelado
// depois que o jogador acerta o código.
const MEDIA = "/m/70b0e29ea73aba34173a1dde";
const auroraGarden = `${MEDIA}/aurora-garden.png`;
const helenaThomas = `${MEDIA}/helena-thomas.jpg`;

// Estruturado pra fácil migração futura para banco de dados (plataforma multi-caso).

const WEEKDAYS = ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"];
const MONTHS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

function todayLabel() {
  const d = new Date();
  return `${WEEKDAYS[d.getDay()]}, ${d.getDate()} de ${MONTHS[d.getMonth()]}`;
}

function nowTime() {
  const d = new Date();
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return `${hh}:${mm}`;
}

export const caseData = {
  caseId: "33",
  caseTitle: "Helena Gomes",
  owner: {
    name: "Helena",
    fullName: "Helena Maria Gomes",
    avatar: "H",
  },
  unlock: {
    pin: "0317",
    hint: "4 dígitos · anotações dela",
  },
  device: {
    carrier: "Vivo",
    battery: 23,
    get date() { return todayLabel(); },
    get timeOnLock() { return nowTime(); },
  },
  notifications: [],

  // ===== APPS =====
  messages: [
    {
      id: "neuza",
      name: "Neuza (vizinha)",
      tag: "apto 202",
      thread: [
        { from: "them", text: "Oi querida, tudo bem?", time: "02/05 16:40" },
        { from: "them", text: "Você teria um pouquinho de ração pra me emprestar? A do meu Mingau acabou", time: "02/05 16:41" },
        { from: "them", text: "Amanhã cedo te devolvo, prometo!", time: "02/05 16:42" },
        { from: "me", text: "Claro minha amiga, pode vir pegar. Eu queria mesmo conversar com você, sei que vai parecer estranho o que eu vou dizer, mas… se algo acontecer comigo cuida do Thomás tá bem.", time: "02/05 16:55" },
      ],
    },
    {
      id: "helio",
      name: "Hélio Barreto",
      tag: "gráfica",
      thread: [
        { from: "them", text: "Helena, preciso te ver.", time: "01/05 19:10" },
        { from: "them", text: "Hoje. Pessoalmente.", time: "01/05 19:11" },
        { from: "them", text: "Não dá pra falar por telefone.", time: "01/05 19:12" },
        { from: "them", text: "Me avisa onde e que horas.", time: "01/05 19:31" },
        { from: "me", text: "PELA ÚLTIMA VEZ ME ESQUECE HÉLIO, JÁ TEM ANOS QUE NÃO TEMOS MAIS NADA, EU VOU NA POLÍCIA SE VOCÊ NÃO PARAR DE ME PERSEGUIR", time: "01/05 19:48" },
      ],
    },
    {
      id: "desconhecido",
      name: "Número desconhecido",
      tag: "sem identificação",
      thread: [
        { from: "them", text: "PARE AGORA DE BRINCAR DE SHERLOCK HOLMES, VOCÊ NÃO TEM IDEIA DE QUANTOS MILHÕES ESTÁ EM JOGO… É O ÚLTIMO AVISO!", time: "30/04 23:47" },
        { from: "me", text: "Estou fazendo um dossiê que irei enviar para um amigo de confiança publicar tudo que eu descobri, não tenho medo de vocês… Nova Aurora não tem dono!", time: "01/05 00:12" },
      ],
    },
    {
      id: "adriana",
      name: "Adriana Lopes",
      tag: "ex-colega",
      thread: [
        { from: "them", text: "Helena, você não tem noção.", time: "20/04 14:22" },
        { from: "them", text: "Essa gente é poderosa. Mais do que você imagina.", time: "20/04 14:23" },
        { from: "them", text: "O que está enterrado nesses arquivos não é só papel. São nomes que ninguém ousa pronunciar.", time: "20/04 14:25" },
        { from: "me", text: "Adriana, me conta o que você viu.", time: "20/04 14:30" },
        { from: "them", text: "Não por aqui. E não me procura mais. Por você. Por mim.", time: "20/04 14:32" },
        { from: "me", text: "Eu irei desmascarar todos eles!", time: "20/04 14:45" },
      ],
    },
  ],


  calls: [
    { name: "Hélio Barreto", type: "missed" as const, count: 50, time: "02/05 19:50" },
    { name: "Luciana Prado", type: "incoming" as const, time: "02/05 17:20", duration: "15 min" },
    { name: "Arnaldo Silva (Vereador)", type: "incoming" as const, time: "01/05 20:30", duration: "12 seg" },
    { name: "Desconhecido", type: "missed" as const, time: "01/05 18:14" },
    { name: "Adriana Lopes", type: "outgoing" as const, time: "30/04 16:02", duration: "8 min" },
  ],

  mails: [
    {
      from: "Luciana Prado <luciana@nva.gov>",
      subject: "Reiteração: Digitalização do acervo",
      time: "01/05 09:12",
      body: `Sra. Helena,

Reitero pela quarta vez a solicitação de liberar o acervo dos anos 1980 para a equipe da Ark Inc. iniciar a digitalização.

Sua resistência tem custado tempo e recursos públicos.

Luciana Prado
Secretária de Administração`,
    },
  ],

  notes: [
    {
      title: "Não serei substituída",
      time: "28/04 21:14",
      body: `Não serei substituída por uma IA e documentos digitalizados`,
    },
    {
      title: "Arquivos",
      time: "30/04 08:32",
      body: `Tem alguém adulterando os documentos dos arquivos...`,
    },
    {
      title: "Valor",
      time: "02/05 18:40",
      body: `5 MILHÕES É MUITO ABAIXO DO MERCADO…`,
    },
  ],

  browserHistory: [
    { time: "02/05 19:20", title: "Aurora Garden — condomínio de alto padrão (site oficial)", url: "https://luxo-aconchego-site.lovable.app/" },
    { time: "02/05 19:05", title: "Como reconhecer ameaças veladas — Psicologia Forense" },
    { time: "02/05 18:32", title: "Aurora Garden lançamento — valor m²" },
    { time: "02/05 17:12", title: "Lei de acesso à informação — prazo arquivos públicos" },
    { time: "01/05 22:00", title: "Diário Oficial Nova Aurora 1981 novembro" },
    { time: "30/04 14:34", title: "Como fazer pão de queijo crocante por fora e macio por dentro" },
    { time: "29/04 09:18", title: "Filmes clássicos para assistir sozinha" },
    { time: "28/04 21:00", title: "Como gravar conversa sem a outra pessoa saber é crime?" },
  ],

  photos: [
    { id: "1", caption: "Panfleto Aurora Garden (recebido na portaria)", image: auroraGarden },
    { id: "2", caption: "Eu e o Thomás em casa", image: helenaThomas },
  ],

  calendar: [
    { date: "02/05", time: "22:00", title: "Ligar Arthur (depois)", color: "var(--ios-blue)" },
    { date: "03/05", time: "09:00", title: "Levar cópias ao cartório", color: "var(--ios-green)" },
    { date: "05/05", time: "14:00", title: "Reunião pública prefeitura", color: "var(--ios-orange)" },
    { date: "07/05", time: "10:00", title: "Vet Tomás", color: "var(--ios-purple)" },
  ],

  uber: [
    { date: "02/05 18:10", from: "Rua das Cerejeiras, 118", to: "Arquivo Público Municipal", price: "R$ 18,40", driver: "Marcos R. · Onix prata" },
    { date: "01/05 20:05", from: "Arquivo Público Municipal", to: "Rua das Cerejeiras, 118", price: "R$ 21,90", driver: "Silvana P. · HB20 branco" },
    { date: "01/05 21:40", from: "Rua das Cerejeiras, 118", to: "Área central, esquina com São Vicente", price: "R$ 16,50", driver: "Ricardo M. · Voyage preto" },
    { date: "29/04 08:45", from: "Rua das Cerejeiras, 118", to: "Cartório 2º Ofício", price: "R$ 14,70", driver: "Jorge L. · Argo cinza" },
  ],
};


export type CaseData = typeof caseData;
