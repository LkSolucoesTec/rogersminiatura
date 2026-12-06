/**
 * ROGER'S MINIATURAS — CONFIGURAÇÕES COMERCIAIS CENTRALIZADAS
 * ------------------------------------------------------------
 * Altere aqui os dados reais da loja. Enquanto um campo estiver vazio ("")
 * o site exibe um aviso elegante de "em configuração" em vez de um link quebrado.
 */
export const site = {
  brand: {
    name: "Roger's Miniaturas",
    short: "Roger's",
    slogan: ["COLECIONE", "APAIXONE-SE", "ACELERE"],
    concept: "Grandes paixões. Pequenas escalas.",
    est: 2024,
  },
  /** WhatsApp — número no formato internacional, somente dígitos. Ex.: "5511999999999" */
  whatsapp: {
    number: "", // PENDENTE: informar o número oficial
    display: "", // Ex.: "(11) 99999-9999"
    defaultMessage:
      "Olá! Estava navegando pelo site da Roger's Miniaturas e gostaria de saber mais sobre as miniaturas disponíveis.",
  },
  instagram: {
    url: "", // PENDENTE: Ex.: "https://www.instagram.com/rogersminiaturas"
    handle: "", // Ex.: "@rogersminiaturas"
  },
  mercadoLivre: {
    storeUrl: "", // PENDENTE: URL da loja oficial no Mercado Livre
  },
  contact: {
    email: "", // PENDENTE
    location: "", // PENDENTE: cidade / UF
    hours: "", // PENDENTE: horário de atendimento
  },
  /** Texto institucional PROVISÓRIO — substituir pela história real da marca. */
  about: {
    title: "UMA PAIXÃO QUE VAI MUITO ALÉM DAS QUATRO RODAS.",
    paragraphs: [
      "A Roger's Miniaturas nasceu do encanto por máquinas extraordinárias e pelo prazer de reuni-las em escala reduzida. Cada miniatura carrega proporção, pintura e detalhes que fazem o colecionador enxergar o carro inteiro em cima da prateleira.",
      "Nosso propósito é aproximar quem coleciona das miniaturas que merecem um lugar de destaque, com atendimento direto e as compras concluídas pelos canais oficiais da loja.",
    ],
    note: "Texto institucional provisório — será substituído pela história real da marca.",
  },
  developer: { name: "AIWebStudio" },
} as const;

export const hasWhatsApp = () => /^\d{10,15}$/.test(site.whatsapp.number.replace(/\D/g, ""));
