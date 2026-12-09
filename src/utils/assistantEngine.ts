import {
  BUSINESS_INFO,
  HighlightCategoryId,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuItem,
  buildWhatsAppUrl,
  formatBRL,
  normalizeText,
} from '../data/menuData';
import { getBusinessStatus } from './businessHours';

export interface AssistantAction {
  type: 'whatsapp' | 'delivery' | 'ifood' | 'link' | 'category';
  label: string;
  href?: string;
  categoryId?: HighlightCategoryId;
}

export interface AssistantReply {
  text: string;
  items?: MenuItem[];
  actions?: AssistantAction[];
}

export const PRIMARY_QUICK_CHIPS = [
  'Tá aberto agora?',
  'Ver espetinhos',
  'Links de delivery',
] as const;

export const MORE_QUICK_CHIPS = [
  'Pratos para 2 a 4 pessoas',
  'Almoço executivo',
  'Bebidas',
  'Endereço e retirada',
] as const;

export const QUICK_CHIPS = [
  ...PRIMARY_QUICK_CHIPS,
  ...MORE_QUICK_CHIPS,
] as const;

function formatItemLine(item: MenuItem): string {
  const priceStr = item.price !== null ? formatBRL(item.price) : 'Consultar valor';
  const servesStr = item.serves ? ` (${item.serves})` : '';
  return `${item.name}${servesStr} — ${priceStr}`;
}

const ORDER_CHANNEL_ACTIONS: AssistantAction[] = [
  {
    type: 'delivery',
    label: 'Delivery Próprio',
    href: BUSINESS_INFO.deliveryUrl,
  },
  {
    type: 'ifood',
    label: 'iFood',
    href: BUSINESS_INFO.ifoodUrl,
  },
];

export function generateAssistantReply(rawInput: string): AssistantReply {
  const q = normalizeText(rawInput);

  if (!q) {
    return {
      text: 'Como posso ajudar? Consulto qualquer item do cardápio completo, informo nosso horário ao vivo ou envio direto os links de pedido.',
      actions: [
        {
          type: 'whatsapp',
          label: 'Pedir no WhatsApp',
          href: buildWhatsAppUrl('Olá, Espetinho Vila Rica! Gostaria de fazer um pedido.'),
        },
        ...ORDER_CHANNEL_ACTIONS,
      ],
    };
  }

  // 1. Live Business Hours & Open/Closed Status (America/Sao_Paulo)
  if (
    /\b(horario|horarios|hora|horas|abre|abertura|aberto|aberta|fecha|fechado|fechada|funcionamento|ta aberto|esta aberto|domingo|sabado|segunda|terca|quarta|quinta|sexta|hoje)\b/.test(
      q,
    )
  ) {
    const live = getBusinessStatus();
    const statusLine = live.isOpen
      ? `No momento estamos ABERTOS agora (${live.detail}).`
      : `No momento estamos FECHADOS agora (${live.detail}).`;

    return {
      text: `${statusLine} Nosso horário de funcionamento é: Segunda a Sexta das 17h às 23h | Sábado e Domingo das 11h às 23h (horário de Brasília).`,
      actions: [
        {
          type: 'whatsapp',
          label: `WhatsApp ${BUSINESS_INFO.whatsappDisplay}`,
          href: buildWhatsAppUrl(
            live.isOpen
              ? 'Olá, Espetinho Vila Rica! Vi que vocês estão abertos agora e quero fazer um pedido.'
              : 'Olá, Espetinho Vila Rica! Gostaria de falar com o atendimento.',
          ),
        },
        ...ORDER_CHANNEL_ACTIONS,
      ],
    };
  }

  // 2. Delivery fee / payment (honest fallback to WhatsApp)
  if (
    /\b(taxa|frete|valor da entrega|quanto custa entregar|entrega para|bairro|entregam em)\b/.test(
      q,
    )
  ) {
    return {
      text: `Fazemos delivery rápido saindo da R. Vila Rica, 146 (Entrada de Santo Antônio). A taxa varia conforme o bairro — consulte no Delivery Próprio, iFood ou direto no WhatsApp ${BUSINESS_INFO.whatsappDisplay}.`,
      actions: [
        { type: 'delivery', label: 'Delivery Próprio', href: BUSINESS_INFO.deliveryUrl },
        { type: 'ifood', label: 'Consultar no iFood', href: BUSINESS_INFO.ifoodUrl },
        {
          type: 'whatsapp',
          label: 'Perguntar no WhatsApp',
          href: buildWhatsAppUrl(
            'Olá, Espetinho Vila Rica! Gostaria de consultar a taxa de entrega para o meu endereço.',
          ),
        },
      ],
    };
  }

  if (/\b(pix|cartao|credito|debito|dinheiro|pagamento|pagar|vale|alelo|sodexo|vr)\b/.test(q)) {
    return {
      text: `Para confirmar as formas de pagamento aceitas hoje (Pix, cartão ou dinheiro), fale direto no WhatsApp ${BUSINESS_INFO.whatsappDisplay} ou finalize pelo Delivery Próprio / iFood.`,
      actions: [
        {
          type: 'whatsapp',
          label: 'Confirmar no WhatsApp',
          href: buildWhatsAppUrl(
            'Olá, Espetinho Vila Rica! Quais formas de pagamento vocês aceitam hoje?',
          ),
        },
        ...ORDER_CHANNEL_ACTIONS,
      ],
    };
  }

  // 3. Location & pickup
  if (
    /\b(endereco|onde fica|localizacao|local|mapa|maps|retirada|retirar|buscar|loja fisica|mesa|santo antonio|jaboatao|rua)\b/.test(
      q,
    )
  ) {
    return {
      text: `Estamos na ${BUSINESS_INFO.addressFull}. Funcionamos de Seg a Sex das 17h às 23h e Sáb e Dom das 11h às 23h — com delivery rápido, retirada no local e mesa.`,
      actions: [
        { type: 'link', label: 'Abrir no Google Maps', href: BUSINESS_INFO.mapsUrl },
        {
          type: 'whatsapp',
          label: 'Pedir para retirada',
          href: buildWhatsAppUrl(
            'Olá, Espetinho Vila Rica! Gostaria de fazer um pedido para retirada no local.',
          ),
        },
      ],
    };
  }

  // 4. Delivery links
  if (/\b(ifood|venda mais|delivery|link|links|aplicativo|app|como pedir|site|cardapio completo)\b/.test(q)) {
    return {
      text: `Você pode ver o cardápio completo e pedir pelo Delivery Próprio (Venda Mais), pelo iFood ou direto no WhatsApp ${BUSINESS_INFO.whatsappDisplay}:`,
      actions: [
        { type: 'delivery', label: 'Cardápio no Delivery Próprio', href: BUSINESS_INFO.deliveryUrl },
        { type: 'ifood', label: 'Pedir no iFood', href: BUSINESS_INFO.ifoodUrl },
        {
          type: 'whatsapp',
          label: 'Pedir no WhatsApp',
          href: buildWhatsAppUrl('Olá, Espetinho Vila Rica! Gostaria de fazer um pedido.'),
        },
      ],
    };
  }

  // 5. Instagram / Google review
  if (/\b(instagram|insta|rede social|avaliacao|avaliar|google|nota)\b/.test(q)) {
    return {
      text: `Nosso Instagram oficial é ${BUSINESS_INFO.instagramHandle} (${BUSINESS_INFO.instagramFollowers}). Se já provou nossos pratos, deixe sua avaliação no Google.`,
      actions: [
        { type: 'link', label: 'Avaliar no Google', href: BUSINESS_INFO.reviewUrl },
        { type: 'link', label: 'Abrir Instagram', href: BUSINESS_INFO.instagramUrl },
      ],
    };
  }

  // 6. Headcount recommendations (full 52-item official catalog)
  const isTwoToFourChip =
    q.includes('2 a 4') || q.includes('2 ou 4') || q.includes('dividir') || q.includes('familia');
  const matchFour = /\b(4|quatro)\s*(pessoas?|adultos?|amigos?)?\b/.test(q);
  const matchThree = /\b(3|tres)\s*(pessoas?|adultos?|amigos?)?\b/.test(q);
  const matchTwo = /\b(2|duas|dois|casal)\s*(pessoas?|adultos?)?\b/.test(q);
  const matchOne = /\b(1|uma|sozinho|sozinha|individual)\s*(pessoa)?\b/.test(q);

  if (isTwoToFourChip) {
    const picks = MENU_ITEMS.filter((i) =>
      [
        'prato-carne-sol-cubos',
        'arrum-carne-sol',
        'brasa-galeto',
        'comp-lingua-media',
        'comp-galeto',
        'comp-maminha-completa',
      ].includes(i.id),
    );
    return {
      text: 'Para 2 a 4 pessoas, temos pratos fatiados, arrumadinhos, cortes na brasa e pratos completos:',
      items: picks,
      actions: [
        { type: 'category', label: 'Ver Pratos no site', categoryId: 'pratos-executivo' },
        {
          type: 'whatsapp',
          label: 'Pedir no WhatsApp',
          href: buildWhatsAppUrl(
            'Olá, Espetinho Vila Rica! Gostaria de pedir um prato para dividir (2 a 4 pessoas).',
          ),
        },
        ...ORDER_CHANNEL_ACTIONS,
      ],
    };
  }

  if (matchFour && !matchTwo) {
    const picks = MENU_ITEMS.filter((i) => i.servesMax === 4);
    return {
      text: 'Para 4 pessoas, recomendo nossos cortes na brasa ou pratos completos:',
      items: picks,
      actions: [
        {
          type: 'whatsapp',
          label: 'Pedir para 4 pessoas',
          href: buildWhatsAppUrl('Olá, Espetinho Vila Rica! Quero fazer um pedido para 4 pessoas.'),
        },
        ...ORDER_CHANNEL_ACTIONS,
      ],
    };
  }

  if (matchThree) {
    const picks = MENU_ITEMS.filter((i) => i.servesMax === 3);
    return {
      text: 'Para 3 pessoas, os arrumadinhos e pratos fatiados servem super bem:',
      items: picks,
      actions: [
        { type: 'category', label: 'Ver Arrumadinho', categoryId: 'arrumadinho' },
        {
          type: 'whatsapp',
          label: 'Pedir para 3 pessoas',
          href: buildWhatsAppUrl('Olá, Espetinho Vila Rica! Quero fazer um pedido para 3 pessoas.'),
        },
        ...ORDER_CHANNEL_ACTIONS,
      ],
    };
  }

  if (matchTwo) {
    const picks = MENU_ITEMS.filter((i) => i.servesMin === 2 && i.servesMax === 2).slice(0, 6);
    return {
      text: 'Para 2 pessoas, temos pratos, petiscos e cortes médios completos:',
      items: picks,
      actions: [
        {
          type: 'whatsapp',
          label: 'Pedir para 2 pessoas',
          href: buildWhatsAppUrl('Olá, Espetinho Vila Rica! Quero fazer um pedido para 2 pessoas.'),
        },
        ...ORDER_CHANNEL_ACTIONS,
      ],
    };
  }

  if (matchOne || /\b(almoco|executivo)\b/.test(q)) {
    const execItems = MENU_ITEMS.filter((i) => i.categoryId === 'almoco-executivo');
    return {
      text: 'Para 1 pessoa, temos o Almoço Executivo (R$ 30,00 com feijão, arroz, macarrão, vinagrete e farofa) ou espetinhos a partir de R$ 9,00:',
      items: execItems,
      actions: [
        { type: 'category', label: 'Ver Pratos & Executivo', categoryId: 'pratos-executivo' },
        {
          type: 'whatsapp',
          label: 'Pedir Almoço Executivo',
          href: buildWhatsAppUrl('Olá, Espetinho Vila Rica! Quero pedir um Almoço Executivo (R$ 30,00).'),
        },
        ...ORDER_CHANNEL_ACTIONS,
      ],
    };
  }

  // 7. Direct category queries
  if (/\b(espetinho|espetinhos|espeto|espetos)\b/.test(q) && q.split(' ').length <= 4) {
    const espetinhos = MENU_ITEMS.filter(
      (i) => i.categoryId === 'espetinhos' && i.id !== 'esp-embalagem',
    );
    return {
      text: 'Todos os espetinhos são assados na brasa com farofa e vinagrete (de R$ 9,00 a R$ 19,00). Confira todas as opções:',
      items: espetinhos,
      actions: [
        { type: 'category', label: 'Ver destaques no site', categoryId: 'espetinhos' },
        {
          type: 'whatsapp',
          label: 'Pedir espetinhos',
          href: buildWhatsAppUrl('Olá, Espetinho Vila Rica! Quero fazer um pedido de espetinhos.'),
        },
        ...ORDER_CHANNEL_ACTIONS,
      ],
    };
  }

  if (/\b(arrumadinho|arrumadinhos)\b/.test(q)) {
    const items = MENU_ITEMS.filter((i) => i.categoryId === 'arrumadinho');
    return {
      text: 'Nossos arrumadinhos servem 3 pessoas com feijão, arroz, vinagrete e farofa:',
      items,
      actions: [
        { type: 'category', label: 'Ver Arrumadinho', categoryId: 'arrumadinho' },
        {
          type: 'whatsapp',
          label: 'Pedir no WhatsApp',
          href: buildWhatsAppUrl('Olá, Espetinho Vila Rica! Gostaria de pedir um Arrumadinho.'),
        },
        ...ORDER_CHANNEL_ACTIONS,
      ],
    };
  }

  if (/\b(bebida|bebidas|refrigerante|refri|beber|suco|agua|coca|fanta|h2o|antarctica|cafe)\b/.test(q)) {
    const specificDrink = MENU_ITEMS.filter(
      (i) =>
        i.categoryId === 'bebidas' &&
        q.split(' ').some((w) => w.length > 2 && normalizeText(i.name).includes(w)),
    );
    const items =
      specificDrink.length > 0
        ? specificDrink
        : MENU_ITEMS.filter((i) => i.categoryId === 'bebidas');
    return {
      text:
        specificDrink.length > 0
          ? 'Encontrei estas opções nas bebidas:'
          : 'Confira a lista completa de bebidas (Suco Jarrão é para mesa/loja física e Café sob consulta):',
      items,
      actions: [
        { type: 'category', label: 'Ver Bebidas', categoryId: 'bebidas' },
        {
          type: 'whatsapp',
          label: 'Pedir no WhatsApp',
          href: buildWhatsAppUrl('Olá, Espetinho Vila Rica! Quero incluir bebidas no meu pedido.'),
        },
        ...ORDER_CHANNEL_ACTIONS,
      ],
    };
  }

  if (/\b(petisco|petiscos|tira gosto|entrada)\b/.test(q)) {
    const items = MENU_ITEMS.filter(
      (i) => i.categoryId === 'petiscos' || i.categoryId === 'petiscos-brasa-medio',
    );
    return {
      text: 'Veja todos os petiscos e cortes na brasa do cardápio completo:',
      items,
      actions: [
        { type: 'category', label: 'Ver Petiscos', categoryId: 'petiscos' },
        {
          type: 'whatsapp',
          label: 'Pedir petiscos',
          href: buildWhatsAppUrl('Olá, Espetinho Vila Rica! Gostaria de pedir petiscos.'),
        },
        ...ORDER_CHANNEL_ACTIONS,
      ],
    };
  }

  if (/\b(porcao|porcoes|acompanhamento|arroz|feijao|macassa|embalagem)\b/.test(q)) {
    const items = MENU_ITEMS.filter(
      (i) => i.categoryId === 'porcoes' || i.id === 'esp-macaxeira' || i.id === 'esp-embalagem',
    );
    return {
      text: 'Estas são as porções e acompanhamentos extras do cardápio completo:',
      items,
      actions: [
        {
          type: 'whatsapp',
          label: 'Pedir no WhatsApp',
          href: buildWhatsAppUrl('Olá, Espetinho Vila Rica! Gostaria de incluir porções extras no pedido.'),
        },
        ...ORDER_CHANNEL_ACTIONS,
      ],
    };
  }

  // 8. Dynamic search across ALL 52 official items
  const stopWords = new Set([
    'tem', 'voces', 'voce', 'qual', 'quais', 'quanto', 'custa', 'valor', 'preco', 'precos',
    'quero', 'queria', 'gostaria', 'pedir', 'ver', 'mostrar', 'sobre', 'com', 'sem', 'para',
    'uma', 'uns', 'umas', 'que', 'por', 'favor', 'cardapio', 'menu', 'ola', 'oi', 'boa',
    'bom', 'dia', 'tarde', 'noite', 'tudo', 'bem',
  ]);

  const tokens = q.split(' ').filter((t) => t.length >= 2 && !stopWords.has(t));

  if (tokens.length > 0) {
    const scored = MENU_ITEMS.map((item) => {
      const cat = MENU_CATEGORIES.find((c) => c.id === item.categoryId);
      const haystack = normalizeText(
        `${item.name} ${item.description ?? ''} ${item.serves ?? ''} ${cat?.label ?? ''}`,
      );
      let score = 0;
      for (const token of tokens) {
        if (normalizeText(item.name).includes(token)) score += 3;
        else if (haystack.includes(token)) score += 1;
      }
      return { item, score };
    })
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score);

    if (scored.length > 0) {
      const matches = scored.slice(0, 7).map((s) => s.item);
      const summaryLines = matches.slice(0, 3).map((m) => formatItemLine(m)).join('; ');
      return {
        text:
          matches.length === 1
            ? `Encontrei no cardápio oficial: ${matches[0].name}${matches[0].description ? ` — ${matches[0].description}` : ''}`
            : `Encontrei ${scored.length} opções no cardápio oficial:`,
        items: matches,
        actions: [
          {
            type: 'whatsapp',
            label: 'Pedir no WhatsApp',
            href: buildWhatsAppUrl(`Olá, Espetinho Vila Rica! Tenho interesse em: ${summaryLines}.`),
          },
          ...ORDER_CHANNEL_ACTIONS,
        ],
      };
    }
  }

  if (/\b(oi|ola|bom dia|boa tarde|boa noite|cardapio|menu|ajuda|tudo bem)\b/.test(q)) {
    const live = getBusinessStatus();
    return {
      text: `Olá! Estamos ${live.isOpen ? 'abertos agora' : 'fechados no momento'} (${live.detail}). Consulto todos os 52 itens do cardápio oficial e envio o link direto para fechar seu pedido.`,
      actions: [
        { type: 'delivery', label: 'Cardápio no Delivery Próprio', href: BUSINESS_INFO.deliveryUrl },
        { type: 'ifood', label: 'Pedir no iFood', href: BUSINESS_INFO.ifoodUrl },
        {
          type: 'whatsapp',
          label: 'Pedir no WhatsApp',
          href: buildWhatsAppUrl('Olá, Espetinho Vila Rica! Gostaria de atendimento.'),
        },
      ],
    };
  }

  return {
    text: `Não encontrei esse item exato aqui. Pergunte sobre horários, cortes (maminha, carne de sol, charque, língua, coração, queijo coalho, galeto, camarão) ou fale direto no WhatsApp ${BUSINESS_INFO.whatsappDisplay}.`,
    actions: [
      {
        type: 'whatsapp',
        label: 'Perguntar no WhatsApp',
        href: buildWhatsAppUrl(`Olá, Espetinho Vila Rica! Tenho uma dúvida: ${rawInput}`),
      },
      ...ORDER_CHANNEL_ACTIONS,
    ],
  };
}
