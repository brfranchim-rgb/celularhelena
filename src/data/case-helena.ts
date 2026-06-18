// Caso 33 — Helena Gomes. Conteúdo do celular simulado.
// Estruturado pra fácil migração futura para banco de dados (plataforma multi-caso).

export const caseData = {
  caseId: "33",
  caseTitle: "Helena Gomes",
  owner: {
    name: "Helena",
    fullName: "Helena Maria Gomes",
    avatar: "H",
  },
  unlock: {
    // PIN derivado da anotação de Helena: "19 - 2" → 1902
    pin: "1902",
    hint: "4 dígitos · anotações dela",
  },
  device: {
    carrier: "Vivo",
    battery: 23, // bateria baixa = tensão narrativa
    date: "sexta-feira, 2 de maio",
    timeOnLock: "20:47",
  },
  notifications: [
    { app: "Mensagens", from: "Arthur Almeida", preview: "Você decifrou?", time: "20:42" },
    { app: "Mensagens", from: "Desconhecido", preview: "Esquece o que você viu.", time: "19:58" },
    { app: "Telefone", from: "Carlos Medeiros", preview: "Chamada perdida (3)", time: "19:30" },
  ],

  // ===== APPS =====
  messages: [
    {
      id: "arthur",
      name: "Arthur Almeida",
      tag: "jornalista",
      lastSeen: "online",
      thread: [
        { from: "them", text: "Helena, recebi seu envelope. Que linguagem é essa??", time: "29/04 18:12" },
        { from: "me", text: "Não é linguagem, Arthur. É data. Soma o que está marcado.", time: "29/04 18:30" },
        { from: "me", text: "19 - 2 → o ano em que tudo começou a ser apagado.", time: "29/04 18:31" },
        { from: "them", text: "1902? não entendi", time: "29/04 18:35" },
        { from: "me", text: "Não. 19 do 2. Fevereiro de 81. Veja o jornal velho que te mandei.", time: "29/04 18:40" },
        { from: "them", text: "ok. e quem está adulterando?", time: "29/04 18:42" },
        { from: "me", text: "Alguém com acesso aos contratos de 2020 em diante. Eu já sei quem é. Tenho prova nos rascunhos do meu computador.", time: "29/04 18:44" },
        { from: "them", text: "Helena, me liga. isso é sério.", time: "29/04 18:45" },
        { from: "me", text: "Hoje à noite ele vem aqui em casa. Disse que quer 'conversar'. Se algo acontecer comigo, a chave está nas minhas anotações.", time: "02/05 19:12" },
        { from: "them", text: "NÃO recebe esse cara sozinha. estou indo aí.", time: "02/05 19:14" },
        { from: "me", text: "Tarde demais. Ele chegou.", time: "02/05 19:47" },
        { from: "them", text: "Helena??", time: "02/05 20:42" },
        { from: "them", text: "Você decifrou?", time: "02/05 20:42" },
      ],
    },
    {
      id: "carlos",
      name: "Carlos Medeiros",
      tag: "imobiliária",
      thread: [
        { from: "them", text: "Helena, precisamos conversar sobre os documentos do Aurora Garden.", time: "30/04 09:10" },
        { from: "me", text: "Não há o que conversar. Os laudos de avaliação foram adulterados.", time: "30/04 09:22" },
        { from: "them", text: "Você não sabe do que está falando. Posso passar aí hoje à noite?", time: "01/05 22:30" },
        { from: "me", text: "Não.", time: "01/05 22:31" },
        { from: "them", text: "Helena. Vou passar aí amanhã 20h. É melhor pra todo mundo se a gente alinhar antes de você falar com a imprensa.", time: "02/05 11:05" },
        { from: "me", text: "Eu não tenho medo de você.", time: "02/05 11:30" },
      ],
    },
    {
      id: "desconhecido",
      name: "Desconhecido",
      tag: "+55 31 ●●●● ●●●●",
      thread: [
        { from: "them", text: "Esquece o que você viu.", time: "02/05 19:58" },
      ],
    },
    {
      id: "adriana",
      name: "Adriana Lopes",
      tag: "ex-colega",
      thread: [
        { from: "them", text: "Helena, eu não posso voltar pro arquivo. Não depois do que vi.", time: "20/04 14:22" },
        { from: "me", text: "Eu sei. E sinto muito pela briga. Você tinha razão.", time: "20/04 14:40" },
        { from: "them", text: "Cuidado com o Carlos. Ele não desiste.", time: "20/04 14:42" },
      ],
    },
  ],

  calls: [
    { name: "Carlos Medeiros", type: "missed", count: 3, time: "Hoje 19:30" },
    { name: "Arthur Almeida", type: "outgoing", time: "Hoje 19:10", duration: "2 min" },
    { name: "Arnaldo Silva (Vereador)", type: "incoming", time: "Ontem 20:30", duration: "12 seg" },
    { name: "Desconhecido", type: "missed", time: "Ontem 18:14" },
    { name: "Adriana Lopes", type: "outgoing", time: "30/04 16:02", duration: "8 min" },
    { name: "Hélio Barreto", type: "incoming", time: "29/04 11:00", duration: "4 min" },
    { name: "Carlos Medeiros", type: "incoming", time: "28/04 22:14", duration: "1 min" },
  ],

  mails: [
    {
      from: "Adriana Lopes <adriana.lopes@nva.gov>",
      subject: "Os arquivos que você pediu",
      time: "02/05 16:40",
      body: `Helena,

Anexei os scans dos contratos 027/2021 e 037/2020. Compare as assinaturas da página 3 — a rubrica do Carlos foi adicionada DEPOIS, está com tinta diferente.

Eu deveria ter te apoiado quando estava no arquivo. Me perdoa.

Cuide-se hoje à noite. Por favor.

Adriana`,
    },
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
      from: "Carlos Medeiros <carlos@medeirosimob.com>",
      subject: "Proposta — confidencial",
      time: "28/04 21:50",
      body: `Helena,

Sei que você é uma profissional dedicada. Por isso quero te oferecer uma consultoria particular pela Medeiros Imobiliária. Valor a combinar — generoso.

Em troca, peço apenas que os documentos do empreendimento Aurora Garden sejam tratados com a discrição que merecem.

Aguardo.

Carlos`,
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
      title: "Anotações",
      time: "02/05 17:30",
      body: `Ganhamos em 81 para perder em 2020?

Tem alguém adulterando.

19 - 2

Não serei substituída por uma IA e documentos digitalizados ✗`,
    },
    {
      title: "Linha do tempo — Aurora Garden",
      time: "01/05 22:10",
      body: `1981 — Terreno doado ao município (jornal 10/nov/1981).
2018 — Laudo de avaliação 004/2018: R$ 2,1 mi.
2020 — Ofício 037/2020 reclassifica área. Sumiço do processo original.
2021 — Contrato 027/2021 imprime relatórios via Gráfica Barreto.
2024 — Contrato 009X/2024 vende terreno por R$ 380 mil à Medeiros Imob.
2025 — Lançamento "Aurora Garden" — empreendimento de R$ 40 mi.

Diferença: ~R$ 39,6 milhões.
Beneficiário direto: Carlos Medeiros.`,
    },
    {
      title: "Senhas",
      time: "12/04 08:00",
      body: `Wi-Fi casa: helena1981
E-mail backup: arquivohelena@proton.me
Cofre digital: ver bilhete na gaveta. NÃO escrever aqui.`,
    },
    {
      title: "Se eu sumir",
      time: "02/05 19:20",
      body: `Arthur — você sabe o que fazer. Está tudo nos rascunhos.
A chave do cofre: data em que ganhamos.
A combinação: o que perdemos.

Não confie em ninguém da prefeitura.`,
    },
  ],

  browserHistory: [
    { time: "02/05 19:05", title: "Como reconhecer ameaças veladas — Psicologia Forense" },
    { time: "02/05 18:40", title: "Medeiros Imobiliária — sócios e CNPJ" },
    { time: "02/05 18:32", title: "Aurora Garden lançamento — valor m²" },
    { time: "02/05 17:50", title: "Como denunciar superfaturamento município MG" },
    { time: "02/05 17:12", title: "Lei de acesso à informação — prazo arquivos públicos" },
    { time: "01/05 23:14", title: "Carlos Medeiros vereador relação 2020" },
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
    { id: "5", caption: "Print conversa Carlos", emoji: "💬", color: "var(--ios-blue)" },
    { id: "6", caption: "Meu gato, Tomás 🐈", emoji: "🐈", color: "var(--ios-purple)" },
    { id: "7", caption: "Arquivo — sala 2", emoji: "📚", color: "var(--ios-green)" },
    { id: "8", caption: "Janela do escritório dele", emoji: "🌃", color: "var(--ios-blue)" },
  ],

  calendar: [
    { date: "02/05", time: "20:00", title: "Carlos Medeiros — em casa", color: "var(--ios-red)" },
    { date: "02/05", time: "22:00", title: "Ligar Arthur (depois)", color: "var(--ios-blue)" },
    { date: "03/05", time: "09:00", title: "Levar cópias ao cartório", color: "var(--ios-green)" },
    { date: "05/05", time: "14:00", title: "Reunião pública prefeitura", color: "var(--ios-orange)" },
    { date: "07/05", time: "10:00", title: "Vet Tomás", color: "var(--ios-purple)" },
  ],

  voiceMemos: [
    { title: "Conversa Carlos (28/04)", duration: "1:42", time: "28/04 22:15", transcript: "...se você insistir em remexer no Aurora Garden, Helena, eu não posso garantir que a sua vida continue tão tranquila quanto está hoje. É um aviso de amigo." },
    { title: "Memo pessoal", duration: "0:34", time: "02/05 19:25", transcript: "Se você está ouvindo isso, eu não estou mais aqui. Foi o Carlos. Ele disse que vinha às vinte horas. Procurem nos rascunhos do meu computador, pasta 'Aurora'." },
    { title: "Reunião arquivo", duration: "12:08", time: "15/04 10:00", transcript: "[reunião administrativa de rotina]" },
  ],

  maps: [
    { name: "Casa", address: "Rua das Cerejeiras, 118 — Alta Floresta", color: "var(--ios-red)", x: 50, y: 60 },
    { name: "Arquivo Municipal", address: "Praça da Sé, s/n — Centro", color: "var(--ios-blue)", x: 45, y: 40 },
    { name: "Medeiros Imobiliária", address: "Av. das Palmeiras, 901", color: "var(--ios-orange)", x: 70, y: 30 },
    { name: "Aurora Garden (obra)", address: "Estrada Velha, km 4", color: "var(--ios-yellow)", x: 25, y: 75 },
    { name: "Jornal Nova Aurora", address: "Rua XV, 220", color: "var(--ios-green)", x: 55, y: 35 },
    { name: "Motel Sedução", address: "Rod. BR-040, km 12", color: "var(--ios-pink)", x: 85, y: 80 },
  ],
};

export type CaseData = typeof caseData;
