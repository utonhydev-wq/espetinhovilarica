export const BUSINESS_INFO = {
  name: 'Espetinho Vila Rica',
  segment: 'Espetaria na brasa, pratos executivos, petiscos e arrumadinhos',
  addressShort: 'R. Vila Rica, 146 — Entrada de Santo Antônio',
  addressFull: 'R. Vila Rica, 146 (Entrada de Santo Antônio), Jaboatão dos Guararapes — PE',
  cityState: 'Jaboatão dos Guararapes — PE',
  whatsappDisplay: '(81) 98737-5761',
  whatsappNumber: '5581987375761',
  whatsappBaseUrl: 'https://wa.me/5581987375761',
  deliveryUrl: 'https://espetinhovilarica.vendamaisdelivery.com.br/',
  deliveryDomain: 'espetinhovilarica.vendamaisdelivery.com.br',
  ifoodUrl:
    'https://www.ifood.com.br/delivery/jaboatao-dos-guararapes-pe/espetinho-do-biquinho-vila-rica/2c6b510f-0ffc-4742-b435-fab05322bd82?UTM_Medium=share',
  instagramUrl: 'https://www.instagram.com/espetinhovilarica/',
  instagramHandle: '@espetinhovilarica',
  instagramFollowers: '+8,3 mil seguidores',
  mapsUrl: 'https://maps.app.goo.gl/8tcaZfm5eEYuj3b29',
  reviewUrl: 'https://search.google.com/local/writereview?placeid=ChIJvxxr5EYdqwcRLDsXbuuqCQ8',
} as const;

/** Consolidated 6 visual categories for the scannable Highlights UI */
export type HighlightCategoryId =
  | 'all'
  | 'espetinhos'
  | 'pratos-executivo'
  | 'arrumadinho'
  | 'petiscos'
  | 'bebidas';

export interface HighlightCategory {
  id: HighlightCategoryId;
  emoji: string;
  label: string;
}

export interface HighlightVariant {
  id: string;
  label: string;
  price: number;
}

export interface HighlightItem {
  id: string;
  categoryId: Exclude<HighlightCategoryId, 'all'>;
  emoji: string;
  name: string;
  description?: string;
  serves?: string;
  price: number;
  priceDisplay?: string;
  inStoreOnly?: boolean;
  /** Optional variant quick-adds for dual-price curated items (e.g., 1L / 2L or Sem gás / Com gás) */
  variants?: HighlightVariant[];
}

export const HIGHLIGHT_CATEGORIES: HighlightCategory[] = [
  { id: 'all', emoji: '🔥', label: 'Todos' },
  { id: 'espetinhos', emoji: '🍢', label: 'Espetinhos' },
  { id: 'pratos-executivo', emoji: '🍽️', label: 'Pratos & Executivo' },
  { id: 'arrumadinho', emoji: '🍲', label: 'Arrumadinho' },
  { id: 'petiscos', emoji: '🍤', label: 'Petiscos' },
  { id: 'bebidas', emoji: '🥤', label: 'Bebidas' },
];

export const HIGHLIGHT_ITEMS: HighlightItem[] = [
  // Espetinhos (6 destaques)
  {
    id: 'esp-maminha',
    categoryId: 'espetinhos',
    emoji: '🥩',
    name: 'Espetinho de Maminha',
    description: 'Na brasa, com farofa e vinagrete',
    price: 18.0,
  },
  {
    id: 'esp-charque',
    categoryId: 'espetinhos',
    emoji: '🔥',
    name: 'Espetinho de Charque',
    description: 'Na brasa, com farofa e vinagrete',
    price: 19.0,
  },
  {
    id: 'esp-fraldinha',
    categoryId: 'espetinhos',
    emoji: '🍢',
    name: 'Espetinho de Fraldinha',
    description: 'Na brasa, com farofa e vinagrete',
    price: 17.0,
  },
  {
    id: 'esp-carne-de-sol-queijo',
    categoryId: 'espetinhos',
    emoji: '🧀',
    name: 'Carne de Sol com Queijo',
    description: 'Na brasa, com farofa e vinagrete',
    price: 16.0,
  },
  {
    id: 'esp-frango-bacon',
    categoryId: 'espetinhos',
    emoji: '🥓',
    name: 'Frango com Bacon',
    description: 'Na brasa, com farofa e vinagrete',
    price: 15.0,
  },
  {
    id: 'esp-frango',
    categoryId: 'espetinhos',
    emoji: '🍗',
    name: 'Espetinho de Frango',
    description: 'Na brasa, com farofa e vinagrete',
    price: 12.0,
  },

  // Pratos & Executivo (5 destaques)
  {
    id: 'exec-maminha',
    categoryId: 'pratos-executivo',
    emoji: '🍱',
    name: 'Almoço Executivo (Maminha ou Carne de Sol)',
    description: 'Feijão, arroz, macarrão, vinagrete e farofa',
    serves: '1 pessoa',
    price: 30.0,
  },
  {
    id: 'prato-carne-sol-fatiada',
    categoryId: 'pratos-executivo',
    emoji: '🥩',
    name: 'Carne de Sol Fatiada',
    description: 'Farofa, vinagrete e macaxeira cozida ou cuscuz',
    serves: 'até 3 pessoas',
    price: 50.0,
  },
  {
    id: 'prato-charque-fatiada',
    categoryId: 'pratos-executivo',
    emoji: '🔥',
    name: 'Charque Fatiada',
    description: 'Acebolada com farofa, vinagrete e macaxeira ou cuscuz',
    serves: 'até 2 pessoas',
    price: 59.9,
  },
  {
    id: 'comp-galeto',
    categoryId: 'pratos-executivo',
    emoji: '🍗',
    name: 'Galeto Completo',
    description: 'Na brasa com feijão, arroz, fritas, macaxeira, vinagrete e farofa',
    serves: '4 pessoas',
    price: 70.0,
  },
  {
    id: 'comp-maminha-completa',
    categoryId: 'pratos-executivo',
    emoji: '👑',
    name: 'Maminha Completa',
    description: 'Na brasa com feijão, arroz, macaxeira, fritas, vinagrete e farofa',
    serves: '4 pessoas',
    price: 119.9,
  },

  // Arrumadinho (3 destaques)
  {
    id: 'arrum-carne-sol',
    categoryId: 'arrumadinho',
    emoji: '🍲',
    name: 'Arrumadinho de Carne de Sol',
    description: 'Feijão, arroz, vinagrete e farofa',
    serves: '3 pessoas',
    price: 52.9,
  },
  {
    id: 'arrum-charque',
    categoryId: 'arrumadinho',
    emoji: '🔥',
    name: 'Arrumadinho de Charque',
    description: 'Feijão, arroz, vinagrete e farofa',
    serves: '3 pessoas',
    price: 58.9,
  },
  {
    id: 'arrum-lingua',
    categoryId: 'arrumadinho',
    emoji: '🥩',
    name: 'Arrumadinho de Língua',
    description: 'Feijão, arroz, vinagrete e farofa',
    serves: '3 pessoas',
    price: 49.9,
  },

  // Petiscos (4 destaques)
  {
    id: 'pet-camarao-fritas',
    categoryId: 'petiscos',
    emoji: '🍤',
    name: 'Camarão com Fritas',
    description: 'Ao alho e óleo com batata frita',
    serves: '2 pessoas',
    price: 48.9,
  },
  {
    id: 'pet-carne-sol-fritas',
    categoryId: 'petiscos',
    emoji: '🍟',
    name: 'Carne de Sol com Fritas ou Macaxeira',
    description: 'Com vinagrete e farofa',
    serves: '2 pessoas',
    price: 43.0,
  },
  {
    id: 'brasa-galeto',
    categoryId: 'petiscos',
    emoji: '🍗',
    name: 'Galeto na Brasa (Petisco)',
    description: 'Com farofa e vinagrete',
    serves: '4 pessoas',
    price: 35.0,
  },
  {
    id: 'pet-macaxeira-frita',
    categoryId: 'petiscos',
    emoji: '🥔',
    name: 'Macaxeira Frita',
    description: 'Porção crocante',
    price: 15.0,
  },

  // Bebidas (4 destaques)
  {
    id: 'beb-coca-zero-lata',
    categoryId: 'bebidas',
    emoji: '🥤',
    name: 'Refrigerante Lata 350ml',
    description: 'Coca Zero, Fanta ou Antártica',
    price: 7.0,
  },
  {
    id: 'beb-coca-zero-1l',
    categoryId: 'bebidas',
    emoji: '🍾',
    name: 'Coca-Cola Zero 1L / 2L',
    price: 12.0,
    priceDisplay: 'R$ 12,00 / R$ 17,00',
    variants: [
      { id: 'beb-coca-zero-1l', label: '1L', price: 12.0 },
      { id: 'beb-coca-zero-2l', label: '2L', price: 17.0 },
    ],
  },
  {
    id: 'beb-suco-jarrao',
    categoryId: 'bebidas',
    emoji: '🍹',
    name: 'Suco Jarrão (Loja Física / Mesa)',
    inStoreOnly: true,
    price: 27.0,
  },
  {
    id: 'beb-agua-sem-gas',
    categoryId: 'bebidas',
    emoji: '💧',
    name: 'Água Mineral 500ml',
    description: 'Sem gás R$ 3,00 / Com gás R$ 4,00',
    price: 3.0,
    priceDisplay: 'R$ 3,00 / R$ 4,00',
    variants: [
      { id: 'beb-agua-sem-gas', label: 'Sem gás', price: 3.0 },
      { id: 'beb-agua-com-gas', label: 'Com gás', price: 4.0 },
    ],
  },
];

/** Complete 52-item Official Catalog kept in full for the AI Assistant & Bag lookup */
export type CategoryId =
  | 'espetinhos'
  | 'almoco-executivo'
  | 'pratos'
  | 'arrumadinho'
  | 'petiscos'
  | 'petiscos-brasa-medio'
  | 'pratos-medio-completos'
  | 'porcoes'
  | 'bebidas';

export interface MenuCategory {
  id: CategoryId;
  label: string;
  highlightCategoryId: Exclude<HighlightCategoryId, 'all'>;
}

export interface MenuItem {
  id: string;
  categoryId: CategoryId;
  name: string;
  description?: string;
  serves?: string;
  servesMin?: number;
  servesMax?: number;
  price: number | null;
  inStoreOnly?: boolean;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  { id: 'espetinhos', label: 'Espetinhos', highlightCategoryId: 'espetinhos' },
  { id: 'almoco-executivo', label: 'Almoço Executivo', highlightCategoryId: 'pratos-executivo' },
  { id: 'pratos', label: 'Pratos', highlightCategoryId: 'pratos-executivo' },
  { id: 'arrumadinho', label: 'Arrumadinho', highlightCategoryId: 'arrumadinho' },
  { id: 'petiscos', label: 'Petiscos', highlightCategoryId: 'petiscos' },
  { id: 'petiscos-brasa-medio', label: 'Petiscos na Brasa e Médio', highlightCategoryId: 'petiscos' },
  { id: 'pratos-medio-completos', label: 'Pratos Médio e Completos', highlightCategoryId: 'pratos-executivo' },
  { id: 'porcoes', label: 'Porções', highlightCategoryId: 'pratos-executivo' },
  { id: 'bebidas', label: 'Bebidas', highlightCategoryId: 'bebidas' },
];

export const MENU_ITEMS: MenuItem[] = [
  // 1. Espetinhos
  { id: 'esp-fraldinha', categoryId: 'espetinhos', name: 'Espetinho de Fraldinha', description: 'Assado na brasa. Acompanha farofa e vinagrete.', price: 17.0 },
  { id: 'esp-maminha', categoryId: 'espetinhos', name: 'Espetinho de Maminha', description: 'Assado na brasa. Acompanha farofa e vinagrete.', price: 18.0 },
  { id: 'esp-charque', categoryId: 'espetinhos', name: 'Espetinho de Charque', description: 'Charque na brasa. Acompanha farofa e vinagrete.', price: 19.0 },
  { id: 'esp-carne-de-sol', categoryId: 'espetinhos', name: 'Espetinho de Carne de Sol', description: 'Assado na brasa. Acompanha farofa e vinagrete.', price: 17.0 },
  { id: 'esp-carne-de-sol-queijo', categoryId: 'espetinhos', name: 'Espetinho de Carne de Sol com Queijo', description: 'Assado na brasa. Acompanha farofa e vinagrete.', price: 16.0 },
  { id: 'esp-lingua', categoryId: 'espetinhos', name: 'Espetinho de Língua', description: 'Assado na brasa. Acompanha farofa e vinagrete.', price: 16.0 },
  { id: 'esp-queijo-coalho', categoryId: 'espetinhos', name: 'Espetinho de Queijo Coalho', description: 'Assado na brasa. Acompanha farofa e vinagrete.', price: 16.0 },
  { id: 'esp-frango-bacon', categoryId: 'espetinhos', name: 'Espetinho de Frango com Bacon', description: 'Assado na brasa. Acompanha farofa e vinagrete.', price: 15.0 },
  { id: 'esp-carne', categoryId: 'espetinhos', name: 'Espetinho de Carne', description: 'Assado na brasa. Acompanha farofa e vinagrete.', price: 14.0 },
  { id: 'esp-coracao', categoryId: 'espetinhos', name: 'Espetinho de Coração', description: 'Assado na brasa. Acompanha farofa e vinagrete.', price: 13.0 },
  { id: 'esp-frango', categoryId: 'espetinhos', name: 'Espetinho de Frango', description: 'Assado na brasa. Acompanha farofa e vinagrete.', price: 12.0 },
  { id: 'esp-salsichao', categoryId: 'espetinhos', name: 'Espetinho de Salsichão', description: 'Assado na brasa. Acompanha farofa e vinagrete.', price: 9.0 },
  { id: 'esp-macaxeira', categoryId: 'espetinhos', name: 'Macaxeira', description: 'Porção de macaxeira para acompanhar sua refeição.', price: null },
  { id: 'esp-embalagem', categoryId: 'espetinhos', name: 'Embalagem', description: 'Embalagem para viagem/delivery.', price: 1.0 },

  // 2. Almoço Executivo
  { id: 'exec-maminha', categoryId: 'almoco-executivo', name: 'Almoço Executivo — Maminha na brasa', description: 'Acompanha feijão, arroz, macarrão, vinagrete e farofa.', serves: 'Serve 01 pessoa', servesMin: 1, servesMax: 1, price: 30.0 },
  { id: 'exec-carne-de-sol', categoryId: 'almoco-executivo', name: 'Almoço Executivo — Carne de Sol na Brasa', description: 'Acompanha feijão, arroz, macarrão, vinagrete e farofa.', serves: 'Serve 01 pessoa', servesMin: 1, servesMax: 1, price: 30.0 },

  // 3. Pratos
  { id: 'prato-carne-sol-cubos', categoryId: 'pratos', name: 'Carne de Sol em cubos', description: 'Acompanha farofa, vinagrete e macaxeira cozida ou cuscuz.', serves: 'Serve 02 pessoas', servesMin: 2, servesMax: 2, price: 40.0 },
  { id: 'prato-lingua-fatiada', categoryId: 'pratos', name: 'Língua Fatiada', description: 'Acompanha farofa, vinagrete, macaxeira cozida ou cuscuz.', serves: 'Serve 03 pessoas', servesMin: 3, servesMax: 3, price: 45.0 },
  { id: 'prato-carne-sol-fatiada', categoryId: 'pratos', name: 'Carne de Sol Fatiada', description: 'Acompanha farofa, vinagrete e macaxeira cozida ou cuscuz.', serves: 'Serve até 03 pessoas', servesMin: 2, servesMax: 3, price: 50.0 },
  { id: 'prato-charque-fatiada', categoryId: 'pratos', name: 'Charque Fatiada', description: 'Charque acebolada fatiada. Acompanha farofa, vinagrete e macaxeira cozida ou cuscuz.', serves: 'Serve até 02 pessoas', servesMin: 2, servesMax: 2, price: 59.9 },

  // 4. Arrumadinho
  { id: 'arrum-lingua', categoryId: 'arrumadinho', name: 'Arrumadinho de Língua', description: 'Acompanha feijão, arroz, vinagrete e farofa.', serves: 'Serve 03 pessoas', servesMin: 3, servesMax: 3, price: 49.9 },
  { id: 'arrum-carne-sol', categoryId: 'arrumadinho', name: 'Arrumadinho de Carne de Sol', description: 'Acompanha feijão, arroz, vinagrete e farofa.', serves: 'Serve 03 pessoas', servesMin: 3, servesMax: 3, price: 52.9 },
  { id: 'arrum-charque', categoryId: 'arrumadinho', name: 'Arrumadinho de Charque', description: 'Acompanha feijão, arroz, vinagrete e farofa.', serves: 'Serve 03 pessoas', servesMin: 3, servesMax: 3, price: 58.9 },

  // 5. Petiscos
  { id: 'pet-macaxeira-frita', categoryId: 'petiscos', name: 'Macaxeira Frita', price: 15.0 },
  { id: 'pet-batata-frita', categoryId: 'petiscos', name: 'Batata Frita', serves: 'Serve 02 pessoas', servesMin: 2, servesMax: 2, price: 18.0 },
  { id: 'pet-camarao-alho', categoryId: 'petiscos', name: 'Camarão ao Alho e Óleo', description: 'Porção de camarão ao alho e óleo.', serves: 'Serve 02 pessoas', servesMin: 2, servesMax: 2, price: 38.0 },
  { id: 'pet-carne-sol-macaxeira', categoryId: 'petiscos', name: 'Carne de Sol com Macaxeira Frita', description: 'Acompanha macaxeira frita, vinagrete e farofa.', serves: 'Serve 02 pessoas', servesMin: 2, servesMax: 2, price: 43.0 },
  { id: 'pet-carne-sol-fritas', categoryId: 'petiscos', name: 'Carne de Sol com Fritas', description: 'Acompanha batata frita, vinagrete e farofa.', serves: 'Serve 02 pessoas', servesMin: 2, servesMax: 2, price: 43.0 },
  { id: 'pet-lingua-macaxeira', categoryId: 'petiscos', name: 'Língua Acebolada com Macaxeira Frita', description: 'Acompanha macaxeira frita, farofa e vinagrete.', serves: 'Serve 02 pessoas', servesMin: 2, servesMax: 2, price: 45.0 },
  { id: 'pet-camarao-fritas', categoryId: 'petiscos', name: 'Camarão com Fritas', description: 'Camarão ao alho e óleo com batata frita.', serves: 'Serve 02 pessoas', servesMin: 2, servesMax: 2, price: 48.9 },

  // 6. Petiscos na Brasa e Médio
  { id: 'brasa-galeto', categoryId: 'petiscos-brasa-medio', name: 'Galeto na Brasa', description: 'Acompanha farofa e vinagrete.', serves: 'Serve 04 pessoas', servesMin: 4, servesMax: 4, price: 35.0 },
  { id: 'brasa-maminha-media-petisco', categoryId: 'petiscos-brasa-medio', name: 'Maminha Média (Petisco)', description: 'Maminha na brasa com farofa, vinagrete e macaxeira cozida.', serves: 'Serve 02 pessoas', servesMin: 2, servesMax: 2, price: 54.9 },
  { id: 'brasa-lingua', categoryId: 'petiscos-brasa-medio', name: 'Língua na Brasa', description: 'Acompanha macaxeira cozida, farofa e vinagrete.', serves: 'Serve 04 pessoas', servesMin: 4, servesMax: 4, price: 64.9 },
  { id: 'brasa-maminha', categoryId: 'petiscos-brasa-medio', name: 'Maminha na Brasa', description: 'Acompanha farofa, vinagrete e macaxeira cozida.', serves: 'Serve 04 pessoas', servesMin: 4, servesMax: 4, price: 84.9 },

  // 7. Pratos Médio e Completos
  { id: 'comp-lingua-media', categoryId: 'pratos-medio-completos', name: 'Língua de Boi Média', description: 'Na brasa. Acompanha feijão, arroz, macaxeira cozida, batata frita, vinagrete e farofa.', serves: 'Serve 02 pessoas', servesMin: 2, servesMax: 2, price: 69.9 },
  { id: 'comp-maminha-media-prato', categoryId: 'pratos-medio-completos', name: 'Maminha Média (Prato)', description: 'Na brasa. Acompanha feijão, arroz, macaxeira cozida, batata frita, vinagrete e farofa.', serves: 'Serve 02 pessoas', servesMin: 2, servesMax: 2, price: 89.9 },
  { id: 'comp-galeto', categoryId: 'pratos-medio-completos', name: 'Galeto Completo', description: 'Na brasa. Acompanha feijão, arroz, batata frita, macaxeira cozida, vinagrete e farofa.', serves: 'Serve 04 pessoas', servesMin: 4, servesMax: 4, price: 70.0 },
  { id: 'comp-lingua-completa', categoryId: 'pratos-medio-completos', name: 'Língua de Boi Completa', description: 'Na brasa. Acompanha feijão, arroz, batata frita, macaxeira cozida, vinagrete e farofa.', serves: 'Serve 04 pessoas', servesMin: 4, servesMax: 4, price: 94.9 },
  { id: 'comp-maminha-completa', categoryId: 'pratos-medio-completos', name: 'Maminha Completa', description: 'Na brasa. Acompanha feijão, arroz, macaxeira cozida, batata frita, vinagrete e farofa.', serves: 'Serve 04 pessoas', servesMin: 4, servesMax: 4, price: 119.9 },

  // 8. Porções
  { id: 'porc-arroz', categoryId: 'porcoes', name: 'Arroz', price: 8.0 },
  { id: 'porc-meio-arroz-feijao', categoryId: 'porcoes', name: 'Meio Arroz e Feijão', price: 12.0 },
  { id: 'porc-feijao-macassa', categoryId: 'porcoes', name: 'Feijão Macassa', price: 12.0 },

  // 9. Bebidas
  { id: 'beb-agua-sem-gas', categoryId: 'bebidas', name: 'Água mineral 500ml SEM GÁS', price: 3.0 },
  { id: 'beb-agua-com-gas', categoryId: 'bebidas', name: 'Água mineral COM GÁS 500ml', price: 4.0 },
  { id: 'beb-antarctica-lata', categoryId: 'bebidas', name: 'Antártica Lata 350ml', price: 7.0 },
  { id: 'beb-coca-zero-lata', categoryId: 'bebidas', name: 'Coca-Cola Zero Açúcar Lata 350ml', price: 7.0 },
  { id: 'beb-fanta-lata', categoryId: 'bebidas', name: 'Fanta Lata 350ml', price: 7.0 },
  { id: 'beb-h2o', categoryId: 'bebidas', name: 'H2O 500ml', price: 8.0 },
  { id: 'beb-coca-zero-1l', categoryId: 'bebidas', name: 'Coca-Cola Zero 1L', price: 12.0 },
  { id: 'beb-coca-zero-2l', categoryId: 'bebidas', name: 'Coca-Cola Zero 2L', price: 17.0 },
  { id: 'beb-suco-jarrao', categoryId: 'bebidas', name: 'Suco (Jarrão) — Loja Física / Mesa', inStoreOnly: true, price: 27.0 },
  { id: 'beb-cafe', categoryId: 'bebidas', name: 'Café', price: null },
];

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function buildWhatsAppUrl(message: string): string {
  return `${BUSINESS_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function normalizeText(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\w\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
