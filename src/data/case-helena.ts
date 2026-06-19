// Caso 33 — Helena Gomes. Conteúdo do celular simulado.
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
    pin: "1902",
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
      id: "adriana",
      name: "Adriana Lopes",
      tag: "ex-colega",
      thread: [
        { from: "them", text: "Helena, você não tem noção.", time: "20/04 14:22" },
        { from: "them", text: "Essa gente é poderosa. Mais do que você imagina.", time: "20/04 14:23" },
        { from: "them", text: "O que está enterrado nesses arquivos não é só papel. São nomes que ninguém ousa pronunciar.", time: "20/04 14:25" },
        { from: "me", text: "Adriana, me conta o que você viu.", time: "20/04 14:30" },
        { from: "them", text: "Não por aqui. E não me procura mais. Por você. Por mim.", time: "20/04 14:32" },
        { from: "them", text: "Se um dia o silêncio for mais alto que o medo, você vai entender.", time: "20/04 14:40" },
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
        { from: "me", text: "Tá tudo bem, Hélio?", time: "01/05 19:30" },
        { from: "them", text: "Me avisa onde e que horas.", time: "01/05 19:31" },
      ],
    },
    {
      id: "neuza",
      name: "Neuza (vizinha)",
      tag: "apto 202",
      thread: [
        { from: "them", text: "Oi querida, tudo bem?", time: "02/05 16:40" },
        { from: "them", text: "Você teria um pouquinho de ração pra me emprestar? A do meu Mingau acabou agora e a pet shop já fechou 😩", time: "02/05 16:41" },
        { from: "them", text: "Amanhã cedo te devolvo, prometo!", time: "02/05 16:42" },
      ],
    },
  ],

  calls: [
    { name: "Hélio Barreto", type: "missed" as const, count: 50, time: "Hoje" },
    { name: "Luciana Prado", type: "incoming" as const, time: "Hoje 17:20", duration: "15 min" },
    { name: "Arthur Almeida", type: "outgoing" as const, time: "Hoje 19:10", duration: "2 min" },
    { name: "Arnaldo Silva (Vereador)", type: "incoming" as const, time: "Ontem 20:30", duration: "12 seg" },
    { name: "Desconhecido", type: "missed" as const, time: "Ontem 18:14" },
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
    {
      from: "Arthur Almeida <arthur@jornalnva.com.br>",
      subject: "Recebi sua carta",
      time: "29/04 19:00",
      body: `Helena,

Recebi. Vou guardar tudo num lugar seguro. Se quiser, posso publicar uma matéria — mas só com sua autorização.

— Arthur`,
    },
  ],

  notes: [
    {
      title: "Senhas",
      time: "12/04 08:00",
      body: `Wi-Fi casa: helena1981
E-mail backup: arquivohelena@proton.me
Cofre digital: ver bilhete na gaveta. NÃO escrever aqui.`,
    },
  ],

  browserHistory: [
    { time: "02/05 19:05", title: "Como reconhecer ameaças veladas — Psicologia Forense" },
    { time: "02/05 18:32", title: "Aurora Garden lançamento — valor m²" },
    { time: "02/05 17:12", title: "Lei de acesso à informação — prazo arquivos públicos" },
    { time: "01/05 22:00", title: "Diário Oficial Nova Aurora 1981 novembro" },
    { time: "30/04 14:34", title: "Como fazer pão de queijo crocante por fora e macio por dentro" },
    { time: "29/04 09:18", title: "Filmes clássicos para assistir sozinha" },
    { time: "28/04 21:00", title: "Como gravar conversa sem a outra pessoa saber é crime?" },
  ],

  photos: [
    { id: "1", caption: "Panfleto Aurora Garden (recebido na portaria)", emoji: "🏘️", color: "var(--ios-orange)" },
    { id: "2", caption: "Recorte — Diário 10/nov/1981", emoji: "📰", color: "var(--ios-yellow)" },
    { id: "3", caption: "Contrato 027/2021 — pág. 3 (rubrica)", emoji: "📄", color: "var(--ios-gray)" },
    { id: "4", caption: "Laudo 004/2018", emoji: "📑", color: "var(--ios-gray)" },
    { id: "6", caption: "Meu gato, Tomás 🐈", emoji: "🐈", color: "var(--ios-purple)" },
    { id: "7", caption: "Arquivo — sala 2", emoji: "📚", color: "var(--ios-green)" },
  ],

  calendar: [
    { date: "02/05", time: "22:00", title: "Ligar Arthur (depois)", color: "var(--ios-blue)" },
    { date: "03/05", time: "09:00", title: "Levar cópias ao cartório", color: "var(--ios-green)" },
    { date: "05/05", time: "14:00", title: "Reunião pública prefeitura", color: "var(--ios-orange)" },
    { date: "07/05", time: "10:00", title: "Vet Tomás", color: "var(--ios-purple)" },
  ],

  voiceMemos: [
    { title: "Reunião arquivo", duration: "12:08", time: "15/04 10:00", transcript: "[reunião administrativa de rotina]" },
  ],

  maps: [
    { name: "Nova Aurora", address: "Cidade — Minas Gerais", color: "var(--ios-blue)", x: 50, y: 50 },
  ],
};

export type CaseData = typeof caseData;
