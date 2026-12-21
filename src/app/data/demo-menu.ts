import { Product } from '../services/menu.service';

// Catálogo local en COP (precios de referencia estimados; ajustar con la carta oficial).
export const DEMO_MENU: Product[] = [
  { name: 'Espresso Americano', description: 'Café espresso de origen diluido en agua caliente, de aroma intenso.', price: 7000, category: 'Bebidas Calientes' },
  { name: 'Cappuccino Clásico', description: 'Espresso doble, leche vaporizada y abundante espuma cremosa.', price: 9000, category: 'Bebidas Calientes' },
  { name: 'Latte de Temporada', description: 'Cremoso latte infusionado con jarabe artesanal y especias.', price: 12000, category: 'Bebidas Calientes' },
  { name: 'Mocaccino', description: 'Combinación de espresso, chocolate artesanal y leche.', price: 11000, category: 'Bebidas Calientes' },

  { name: 'AeroPress de Origen', description: 'Extracción limpia y aromática resaltando notas del grano regional.', price: 11000, category: 'Métodos Filtrados' },
  { name: 'Café de Origen Único (V60)', description: 'Grano selecto de fincas colombianas cultivadas en altura, con notas cítricas y florales.', price: 12000, category: 'Métodos Filtrados' },

  { name: 'Cold Brew Fresa', description: 'Café extraído en frío por 18 horas con notas afrutadas.', price: 12000, category: 'Bebidas Frías' },
  { name: 'Latte Frío de Vainilla', description: 'Espresso servido sobre hielo, leche fresca y jarabe de vainilla.', price: 13000, category: 'Bebidas Frías' },
  { name: 'Frappé de Caramelo', description: 'Bebida granizada con café, salsa de caramelo y crema batida.', price: 14000, category: 'Bebidas Frías' },

  { name: 'Pastel de Zanahoria', description: 'Húmedo bizcocho con nueces, especias y glaseado de queso crema.', price: 11000, category: 'Repostería y Snacks' },
  { name: 'Croissant de Mantequilla', description: 'Hojaldre crujiente horneado diariamente según receta francesa.', price: 7000, category: 'Repostería y Snacks' },
  { name: 'Cheesecake de Frutos Rojos', description: 'Suave tarta de queso con base crujiente y coulis de bayas.', price: 12000, category: 'Repostería y Snacks' },

  { name: 'Café de Origen Fresno — 250 g (En grano)', description: 'Cosecha del norte del Tolima (Fresno), tostado medio en grano entero para moler en casa.', price: 28000, category: 'Café en Grano' },
  { name: 'Café de Origen Fresno — 250 g (Molido)', description: 'Café de especialidad de Fresno, Tolima. Indica tu método (espresso, prensa, V60 o AeroPress) al pedir.', price: 28000, category: 'Café en Grano' },
  { name: 'Café de Origen Fresno — Libra 500 g (En grano)', description: 'Presentación de libra en grano entero de altura, notas dulces y balanceadas.', price: 52000, category: 'Café en Grano' },
  { name: 'Café de Origen Fresno — Libra 500 g (Molido)', description: 'Presentación de libra molida al instante según tu cafetera o método favorito.', price: 52000, category: 'Café en Grano' }
];

export const FEATURED_NAMES = [
  'Cappuccino Clásico',
  'AeroPress de Origen',
  'Cold Brew Fresa',
  'Pastel de Zanahoria'
];
