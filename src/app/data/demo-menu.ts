import { Product } from '../services/menu.service';

// Catálogo local en COP (precios de referencia estimados; ajustar con la carta oficial).
export const DEMO_MENU: Product[] = [
  {
    name: 'Espresso Americano',
    description: 'Café espresso de origen diluido en agua caliente, de aroma intenso y cuerpo limpio.',
    price: 7000,
    category: 'Bebidas Calientes',
    tag: 'Origen Tolima',
    notes: ['Cacao', 'Panela', 'Limpio']
  },
  {
    name: 'Cappuccino Clásico',
    description: 'Espresso doble, leche vaporizada sedosa y abundante espuma cremosa.',
    price: 9000,
    category: 'Bebidas Calientes',
    tag: 'Espresso doble',
    notes: ['Cremoso', 'Caramelo', 'Balanceado'],
    highlight: 'Más pedido'
  },
  {
    name: 'Latte de Temporada',
    description: 'Cremoso latte infusionado con jarabe artesanal y un toque especiado.',
    price: 12000,
    category: 'Bebidas Calientes',
    tag: 'Edición de barra',
    notes: ['Canela', 'Vainilla', 'Dulce'],
    highlight: 'Recomendado'
  },
  {
    name: 'Mocaccino',
    description: 'Combinación de espresso de especialidad, chocolate artesanal y leche vaporizada.',
    price: 11000,
    category: 'Bebidas Calientes',
    tag: 'Cacao artesanal',
    notes: ['Chocolate', 'Avellana']
  },

  {
    name: 'AeroPress de Origen',
    description: 'Extracción limpia y aromática que resalta la dulzura natural del grano regional.',
    price: 11000,
    category: 'Métodos Filtrados',
    tag: 'Método ganador',
    notes: ['Floral', 'Panela', 'Jugo dulce'],
    highlight: 'Premiado'
  },
  {
    name: 'Café de Origen Único (V60)',
    description: 'Grano selecto de fincas colombianas de altura, filtrado manual taza a taza.',
    price: 12000,
    category: 'Métodos Filtrados',
    tag: 'Filtrado manual',
    notes: ['Cítrico', 'Frutos rojos', 'Floral']
  },

  {
    name: 'Cold Brew Fresa',
    description: 'Café extraído en frío durante 18 horas con notas afrutadas y baja acidez.',
    price: 12000,
    category: 'Bebidas Frías',
    tag: 'Extracción 18h',
    notes: ['Fresa', 'Refrescante', 'Suave'],
    highlight: 'Favorito'
  },
  {
    name: 'Latte Frío de Vainilla',
    description: 'Espresso servido sobre hielo cristalino, leche fresca y jarabe natural de vainilla.',
    price: 13000,
    category: 'Bebidas Frías',
    tag: 'Sobre hielo',
    notes: ['Vainilla', 'Cremoso']
  },
  {
    name: 'Frappé de Caramelo',
    description: 'Bebida granizada con café de especialidad, salsa de caramelo y crema batida.',
    price: 14000,
    category: 'Bebidas Frías',
    tag: 'Granizado',
    notes: ['Caramelo', 'Indulgente']
  },

  {
    name: 'Pastel de Zanahoria',
    description: 'Húmedo bizcocho artesanal con nueces, especias y glaseado de queso crema.',
    price: 11000,
    category: 'Repostería y Snacks',
    tag: 'Receta de casa',
    notes: ['Nueces', 'Queso crema'],
    highlight: 'Imperdible'
  },
  {
    name: 'Croissant de Mantequilla',
    description: 'Hojaldre crujiente horneado diariamente según receta francesa tradicional.',
    price: 7000,
    category: 'Repostería y Snacks',
    tag: 'Horneado diario',
    notes: ['Mantequilla', 'Crujiente']
  },
  {
    name: 'Cheesecake de Frutos Rojos',
    description: 'Suave tarta de queso con base crocante y coulis natural de bayas.',
    price: 12000,
    category: 'Repostería y Snacks',
    tag: 'Repostería fría',
    notes: ['Frutos rojos', 'Cremoso']
  },

  {
    name: 'Café de Origen Fresno — 250 g (En grano)',
    description: 'Cosecha del norte del Tolima (Fresno), tostado medio en grano entero para moler en casa.',
    price: 28000,
    category: 'Café en Grano',
    tag: 'Fresno · Tolima',
    notes: ['Grano entero', 'Tueste medio', '250 g'],
    highlight: 'Para llevar'
  },
  {
    name: 'Café de Origen Fresno — 250 g (Molido)',
    description: 'Café de especialidad de Fresno. Indica tu método (espresso, prensa, V60 o AeroPress) al pedir.',
    price: 28000,
    category: 'Café en Grano',
    tag: 'Fresno · Tolima',
    notes: ['Molido al punto', '250 g']
  },
  {
    name: 'Café de Origen Fresno — Libra 500 g (En grano)',
    description: 'Presentación de libra en grano entero de altura, notas dulces y balanceadas.',
    price: 52000,
    category: 'Café en Grano',
    tag: 'Fresno · 500 g',
    notes: ['Grano entero', 'Rinde +40 tazas']
  },
  {
    name: 'Café de Origen Fresno — Libra 500 g (Molido)',
    description: 'Presentación de libra molida al instante según tu cafetera o método favorito.',
    price: 52000,
    category: 'Café en Grano',
    tag: 'Fresno · 500 g',
    notes: ['Molido al instante', '500 g']
  }
];

export const FEATURED_NAMES = [
  'Cappuccino Clásico',
  'AeroPress de Origen',
  'Cold Brew Fresa',
  'Pastel de Zanahoria'
];
