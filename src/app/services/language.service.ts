import { Injectable, PLATFORM_ID, computed, effect, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type LangCode = 'es' | 'en';

const STORAGE_KEY = 'coloquial_lang_v1';

export function detectDeviceLanguage(
  browserLanguages?: readonly string[],
  fallback: LangCode = 'es'
): LangCode {
  if (!browserLanguages || browserLanguages.length === 0) return fallback;

  let sawAnyLocale = false;
  for (const raw of browserLanguages) {
    if (!raw || typeof raw !== 'string') continue;
    const primary = raw.trim().toLowerCase().split(/[-_]/)[0];
    if (!primary) continue;
    sawAnyLocale = true;
    if (primary === 'es') return 'es';
    if (primary === 'en') return 'en';
  }

  return sawAnyLocale ? 'en' : fallback;
}

const TRANSLATIONS: Record<LangCode, Record<string, string>> = {
  es: {
    // Navbar & Global
    'nav.home': 'Inicio',
    'nav.menu': 'Menú',
    'nav.about': 'Nosotros',
    'nav.awards': 'Reconocimientos',
    'nav.contact': 'Contacto',
    'nav.openCart': 'Abrir carrito',
    'nav.items': 'artículos',
    'nav.lightMode': 'Cambiar a modo claro',
    'nav.darkMode': 'Cambiar a modo oscuro',
    'nav.openMenu': 'Abrir menú',
    'nav.closeMenu': 'Cerrar menú',
    'nav.langAria': 'Seleccionar idioma',
    'fab.menu': 'Carta',
    'fab.menuAria': 'Ver carta completa',
    'fab.whatsappAria': 'Escribir por WhatsApp',
    'fab.viewOrder': 'Ver pedido',
    'toast.added': 'añadido al pedido',

    // Footer
    'footer.location': 'Carrera 2ª A #6-90 · Mariquita',
    'footer.hours': 'L–D 8:00 AM – 9:00 PM',
    'footer.qrView': 'Vista QR',
    'footer.qrKit': 'Kit QR',
    'footer.whatsapp': 'Hablar por WhatsApp',
    'footer.madeBy': 'Hecho by',

    // Cart Drawer
    'cart.aria': 'Carrito de pedido',
    'cart.title': 'Tu Pedido',
    'cart.close': 'Cerrar carrito',
    'cart.empty': 'Tu carrito está vacío.',
    'cart.viewMenu': 'Ver el menú',
    'cart.whatsappDirect': 'Escribir directo por WhatsApp',
    'cart.total': 'Total',
    'cart.orderWa': 'Pedir por WhatsApp',
    'cart.clear': 'Vaciar carrito',
    'cart.removeOne': 'Quitar uno de',
    'cart.addOne': 'Agregar uno de',
    'cart.remove': 'Eliminar',

    // Product Card
    'card.price': 'Precio',
    'card.add': 'Agregar',

    // Slider
    'slider.eyebrow': 'Coloquial · Café de Especialidad',
    'slider.prev': 'Diapositiva anterior',
    'slider.next': 'Siguiente diapositiva',
    'slider.dot': 'Ir a diapositiva',

    // Home
    'home.favEyebrow': 'Recomendado',
    'home.favTitle': 'Nuestros Favoritos del Mes',
    'home.favSub': 'Una selección exclusiva de nuestras bebidas y postres artesanales más aclamados por la comunidad.',
    'home.viewFullMenu': 'Ver Menú Completo',
    'home.beansEyebrow': 'Origen Fresno, Tolima',
    'home.beansTitle': 'Lleva Nuestro Café a Casa',
    'home.beansSub': 'Grano seleccionado de fincas del norte del Tolima en Fresno, disponible en grano entero o molido según tu método de preparación.',
    'home.beansCta': 'Ver todas las presentaciones de Café en Grano',
    'home.whyEyebrow': 'Calidad y Servicio',
    'home.whyTitle': '¿Por Qué Elegirnos?',
    'home.whySub': 'Nos dedicamos a cuidar cada pequeño detalle para brindarte una experiencia memorable en cada visita.',
    'home.why1.title': 'Café de Calidad Suprema',
    'home.why1.desc': 'Seleccionamos cuidadosamente granos de especialidad de origen ético y sostenible de las mejores regiones del mundo.',
    'home.why2.title': 'Repostería Fresca Diaria',
    'home.why2.desc': 'Nuestros panaderos y reposteros elaboran todo a mano y hornean cada mañana para asegurar frescura y sabor incomparables.',
    'home.why3.title': 'Ambiente Acogedor',
    'home.why3.desc': 'Un refugio de diseño moderno y acogedor, perfecto tanto para concentrarte en tu trabajo como para charlar con amigos.',
    'home.mapEyebrow': 'Google Maps · Mariquita',
    'home.openNow': 'Abierto hoy · hasta 9:00 PM',
    'home.closedNow': 'Cerrado ahora · abre 8:00 AM',
    'home.reviewsCount': 'Más de 120 reseñas de visitantes',
    'home.hoursFull': 'Lunes a Domingo · 8:00 AM – 9:00 PM',
    'home.directions': 'Cómo llegar',
    'home.copyAddr': 'Copiar dirección',
    'home.copiedAddr': '¡Dirección copiada!',
    'home.viewReviews': 'Ver reseñas en Google Maps',
    'home.mapHint': 'Mapa interactivo · arrastra o haz zoom',
    'home.mapModeAria': 'Vista del mapa',
    'home.mapModeMap': 'Mapa',
    'home.mapModeSat': 'Satélite',
    'home.rep1.title': 'Café de especialidad',
    'home.rep1.desc': 'Destacan la frescura del grano, los métodos filtrados y el sabor consistente en cada taza.',
    'home.rep2.title': 'Atención cercana',
    'home.rep2.desc': 'Valoran la calidez del equipo al explicar el origen y método sin tecnicismos.',
    'home.rep3.title': 'Ambiente del local',
    'home.rep3.desc': 'Un punto de encuentro tranquilo en Mariquita para conversar, trabajar o disfrutar la tarde.',

    // Menu Page
    'menu.eyebrow': 'Nuestra Carta',
    'menu.title': 'Nuestro Menú Completo',
    'menu.sub': 'Explora nuestra selección de cafés cultivados con amor y nuestra repostería horneada fresca cada mañana.',
    'menu.demoMsg': 'Mostrando carta local en pesos colombianos (COP). Precios de referencia sujetos a actualización con el menú oficial.',
    'menu.loading': 'Cargando nuestro delicioso menú...',
    'menu.retry': 'Reintentar Cargar',
    'menu.all': 'Todas',
    'menu.items': 'ítems',

    // About Page
    'about.eyebrow': 'Nuestra Esencia',
    'about.title': 'Nuestra Historia y Pasión',
    'about.sub': 'Descubre cómo transformamos un sueño en el primer templo de café de especialidad de Mariquita, Tolima.',
    'about.g1.title': 'De la Mecánica al Café Especial',
    'about.g1.p1': 'Nuestra historia comenzó con una transformación inesperada. <strong>Gabriel Pineda</strong>, apasionado de los motores y mecánico automotriz de profesión, se cruzó con el mundo del café de especialidad de una manera casual. Al visitar una cafetería premium, fue cautivado por la complejidad de sabores y el arte detrás de cada preparación.',
    'about.g1.p2': 'Ese primer sorbo encendió una curiosidad insaciable. Gabriel decidió colgar las herramientas del taller para sumergirse por completo en cursos, catas y formaciones especializadas, determinado a traer esa cultura única a su tierra.',
    'about.g1.quote': '"El café nos une en conversaciones que no necesitan tecnicismos."',
    'about.g1.tagline': 'Amor en estado líquido',
    'about.g2.badge': 'Est. Diciembre 2022',
    'about.g2.imgText': 'El primer espacio de café de especialidad en Mariquita, Tolima.',
    'about.g2.title': '¿Por Qué "Coloquial"?',
    'about.g2.p1': 'Queríamos derribar barreras. El café especial suele parecer intimidante, lleno de tecnicismos y rituales complejos. Elegimos el nombre <strong>Coloquial</strong> para reflejar la cercanía, la sencillez y la calidez de una conversación fluida entre amigos.',
    'about.g2.p2': 'Fundada oficialmente el <strong>12 de diciembre de 2022</strong>, Coloquial Coffee nació con la misión no solo de servir café, sino de educar. Nos propusimos guiar a locales y visitantes en Mariquita para que aprendan a reconocer notas de sabor, métodos de filtrado y valoren el arduo trabajo de los caficultores de nuestra región y del país.',
    'about.pillarsTitle': 'Nuestros Pilares',
    'about.p1.title': 'Educación',
    'about.p1.desc': 'Explicamos cada método de extracción y el origen de los granos para que cada taza sea una lección de sabor.',
    'about.p2.title': 'Trato Directo',
    'about.p2.desc': 'Trabajamos mano a mano con productores locales colombianos, promoviendo precios justos y cosechas sostenibles.',
    'about.p3.title': 'Sencillez',
    'about.p3.desc': 'El café extraordinario debe ser accesible para todos, servido en un ambiente cómodo, relajado y amigable.',

    // Recognitions Page
    'rec.eyebrow': 'Orgullo Tolimense',
    'rec.title': 'Reconocimientos y Cultura Cafetera',
    'rec.sub': 'Cada taza cuenta una historia de constancia, semillero familiar y representación de San Sebastián de Mariquita en escenarios regionales y nacionales.',
    'rec.awardsEyebrow': 'Trayectoria',
    'rec.awardsTitle': 'Premios y Competencias',
    'rec.awardsNote': 'Barismo, Arte Latte, AeroPress y Catación',
    'rec.impactEyebrow': 'Comunidad',
    'rec.impactTitle': 'Reconocimiento Social y Cultural',
    'rec.partnersEyebrow': 'Respaldo',
    'rec.partnersTitle': 'Patrocinadores, Aliados y Medios',
    'rec.partnersSub': 'Espacios institucionales, ferias cafeteras y medios que han respaldado y visibilizado nuestra labor.',
    'rec.ctaMenu': 'Explorar la Carta',
    'rec.ctaQr': 'Ir a Vista Móvil QR',

    // Contact Page
    'contact.eyebrow': 'Contacto',
    'contact.title': 'Conéctate con Nosotros',
    'contact.sub': '¿Preguntas, comentarios o quieres reservar para un evento especial? ¡Estamos listos para escucharte!',
    'contact.infoTitle': 'Información del Local',
    'contact.addrLabel': 'Dirección',
    'contact.phoneLabel': 'Teléfono / WhatsApp',
    'contact.emailLabel': 'Correo Electrónico',
    'contact.hoursLabel': 'Horario de Atención',
    'contact.hoursValue': 'Lunes a Domingo: 8:00 AM - 9:00 PM',
    'contact.mapTitle': 'Encuéntranos en Mariquita',
    'contact.mapBtn': 'Cómo llegar (Google Maps)',
    'contact.formTitle': 'Envíanos un Mensaje',
    'contact.nameLabel': 'Nombre',
    'contact.namePh': 'Tu nombre completo',
    'contact.emailInputLabel': 'Correo Electrónico',
    'contact.emailPh': 'tu@correo.com',
    'contact.msgLabel': 'Mensaje',
    'contact.msgPh': '¿En qué podemos ayudarte?',
    'contact.submit': 'Enviar Mensaje',
    'contact.sending': 'Enviando...',
    'contact.demoSuccess': 'Mensaje registrado localmente (modo demo). Para respuesta directa escríbenos por WhatsApp.',
    'contact.success': '¡Mensaje enviado con éxito! Nos pondremos en contacto muy pronto.',
    'contact.error': 'No pudimos enviar el mensaje en este momento. Intenta por WhatsApp o redes sociales.',

    // QR Page
    'qr.fullSite': 'Sitio completo',
    'qr.tagline': 'Café de especialidad · Amor en estado líquido',
    'qr.hours': 'L–D · 8:00 AM – 9:00 PM',
    'qr.mapsReviews': '4.7 ★ en Google Maps (+120 reseñas)',
    'qr.viewMenu': 'Ver Carta Completa',
    'qr.viewMenuSub': 'Cafés, filtrados, frías y repostería',
    'qr.directions': 'Cómo llegar',
    'qr.categoriesTitle': 'Explorar por categoría',
    'qr.featuredTitle': 'Los más pedidos',
    'qr.pricesCop': 'Precios COP',
    'qr.history': 'Nuestra Historia',
    'qr.downloadQr': 'Descargar QR',
    'qr.footerTag': 'Escanea y comparte ·',
    'qr.viewOrder': 'Ver pedido',

    // QR Kit Page
    'kit.eyebrow': 'Material Descargable',
    'kit.title': 'Kit de Códigos QR · Coloquial',
    'kit.sub': 'Descarga el QR oficial en el tamaño que necesites para pasarlo al celular, enviarlo o imprimirlo en mesas.',
    'kit.targetLabel': 'Destino del QR',
    'kit.copyLink': 'Copiar enlace',
    'kit.copied': 'Enlace copiado',
    'kit.tryQr': 'Probar vista móvil /qr',
    'kit.download': 'Descargar'
  },
  en: {
    // Navbar & Global
    'nav.home': 'Home',
    'nav.menu': 'Menu',
    'nav.about': 'About',
    'nav.awards': 'Awards',
    'nav.contact': 'Contact',
    'nav.openCart': 'Open cart',
    'nav.items': 'items',
    'nav.lightMode': 'Switch to light mode',
    'nav.darkMode': 'Switch to dark mode',
    'nav.openMenu': 'Open menu',
    'nav.closeMenu': 'Close menu',
    'nav.langAria': 'Select language',
    'fab.menu': 'Menu',
    'fab.menuAria': 'View full menu',
    'fab.whatsappAria': 'Chat on WhatsApp',
    'fab.viewOrder': 'View order',
    'toast.added': 'added to order',

    // Footer
    'footer.location': 'Carrera 2ª A #6-90 · Mariquita',
    'footer.hours': 'Mon–Sun 8:00 AM – 9:00 PM',
    'footer.qrView': 'QR View',
    'footer.qrKit': 'QR Kit',
    'footer.whatsapp': 'Chat on WhatsApp',
    'footer.madeBy': 'Built by',

    // Cart Drawer
    'cart.aria': 'Order cart',
    'cart.title': 'Your Order',
    'cart.close': 'Close cart',
    'cart.empty': 'Your cart is empty.',
    'cart.viewMenu': 'View the menu',
    'cart.whatsappDirect': 'Message us on WhatsApp',
    'cart.total': 'Total',
    'cart.orderWa': 'Order via WhatsApp',
    'cart.clear': 'Clear cart',
    'cart.removeOne': 'Remove one',
    'cart.addOne': 'Add one',
    'cart.remove': 'Remove',

    // Product Card
    'card.price': 'Price',
    'card.add': 'Add',

    // Slider
    'slider.eyebrow': 'Coloquial · Specialty Coffee',
    'slider.prev': 'Previous slide',
    'slider.next': 'Next slide',
    'slider.dot': 'Go to slide',

    // Home
    'home.favEyebrow': 'Recommended',
    'home.favTitle': 'Monthly Favorites',
    'home.favSub': 'A curated selection of our most loved drinks and artisan pastries.',
    'home.viewFullMenu': 'View Full Menu',
    'home.beansEyebrow': 'Origin Fresno, Tolima',
    'home.beansTitle': 'Take Our Coffee Home',
    'home.beansSub': 'Selected beans from northern Tolima farms in Fresno, available whole bean or ground for your brew method.',
    'home.beansCta': 'See all Coffee Bean options',
    'home.whyEyebrow': 'Quality & Service',
    'home.whyTitle': 'Why Choose Us?',
    'home.whySub': 'We care about every small detail so every visit feels memorable.',
    'home.why1.title': 'Exceptional Coffee',
    'home.why1.desc': 'We source ethical, sustainable specialty beans from top Colombian high-altitude growers.',
    'home.why2.title': 'Daily Fresh Bakery',
    'home.why2.desc': 'Our bakers craft everything by hand each morning for unbeatable freshness and flavor.',
    'home.why3.title': 'Cozy Atmosphere',
    'home.why3.desc': 'A warm, modern refuge ideal for focusing on work or catching up with friends.',
    'home.mapEyebrow': 'Google Maps · Mariquita',
    'home.openNow': 'Open today · until 9:00 PM',
    'home.closedNow': 'Closed now · opens 8:00 AM',
    'home.reviewsCount': 'Over 120 visitor reviews',
    'home.hoursFull': 'Monday to Sunday · 8:00 AM – 9:00 PM',
    'home.directions': 'Directions',
    'home.copyAddr': 'Copy address',
    'home.copiedAddr': 'Address copied!',
    'home.viewReviews': 'View reviews on Google Maps',
    'home.mapHint': 'Interactive map · drag or zoom',
    'home.mapModeAria': 'Map view',
    'home.mapModeMap': 'Map',
    'home.mapModeSat': 'Satellite',
    'home.rep1.title': 'Specialty coffee',
    'home.rep1.desc': 'Guests praise the fresh beans, pour-over methods, and consistent cup quality.',
    'home.rep2.title': 'Warm service',
    'home.rep2.desc': 'Visitors love how clearly our team explains origins and brewing without jargon.',
    'home.rep3.title': 'Local vibe',
    'home.rep3.desc': 'A calm meeting spot in Mariquita to chat, work, or enjoy the afternoon.',

    // Menu Page
    'menu.eyebrow': 'Our Menu',
    'menu.title': 'Full Menu',
    'menu.sub': 'Explore our selection of lovingly grown coffees and pastries baked fresh every morning.',
    'menu.demoMsg': 'Showing local menu in Colombian pesos (COP). Reference prices subject to confirmation with the official menu.',
    'menu.loading': 'Loading our delicious menu...',
    'menu.retry': 'Retry Loading',
    'menu.all': 'All',
    'menu.items': 'items',

    // About Page
    'about.eyebrow': 'Our Essence',
    'about.title': 'Our Story & Passion',
    'about.sub': 'Discover how we turned a dream into the first specialty coffee space in Mariquita, Tolima.',
    'about.g1.title': 'From Mechanics to Specialty Coffee',
    'about.g1.p1': 'Our story began with an unexpected turn. <strong>Gabriel Pineda</strong>, an automotive mechanic passionate about engines, stumbled into specialty coffee by chance. Visiting a premium cafe, he was captivated by the depth of flavors and craft behind every pour.',
    'about.g1.p2': 'That first sip sparked an unstoppable curiosity. Gabriel traded workshop tools for cupping classes and barista training, determined to bring that culture to his hometown.',
    'about.g1.quote': '"Coffee brings us together in conversations that need no jargon."',
    'about.g1.tagline': 'Love in liquid form',
    'about.g2.badge': 'Est. December 2022',
    'about.g2.imgText': 'The first specialty coffee space in Mariquita, Tolima.',
    'about.g2.title': 'Why "Coloquial"?',
    'about.g2.p1': 'We wanted to break barriers. Specialty coffee can feel intimidating, full of jargon and stiff rituals. We chose <strong>Coloquial</strong> to reflect closeness, simplicity, and the warmth of an easy conversation among friends.',
    'about.g2.p2': 'Officially founded on <strong>December 12, 2022</strong>, Coloquial Coffee was born not just to serve coffee, but to teach—guiding locals and travelers in Mariquita to explore tasting notes, brew methods, and the dedication of Colombian growers.',
    'about.pillarsTitle': 'Our Pillars',
    'about.p1.title': 'Education',
    'about.p1.desc': 'We explain every extraction method and bean origin so each cup is a lesson in flavor.',
    'about.p2.title': 'Direct Trade',
    'about.p2.desc': 'We partner directly with local Colombian growers, supporting fair prices and sustainable harvests.',
    'about.p3.title': 'Simplicity',
    'about.p3.desc': 'Extraordinary coffee should be approachable for everyone in a relaxed, welcoming space.',

    // Recognitions Page
    'rec.eyebrow': 'Tolima Pride',
    'rec.title': 'Awards & Coffee Culture',
    'rec.sub': 'Every cup tells a story of dedication, family mentorship, and representing San Sebastián de Mariquita on regional and national stages.',
    'rec.awardsEyebrow': 'Track Record',
    'rec.awardsTitle': 'Awards & Competitions',
    'rec.awardsNote': 'Barista, Latte Art, AeroPress & Cupping',
    'rec.impactEyebrow': 'Community',
    'rec.impactTitle': 'Social & Cultural Impact',
    'rec.partnersEyebrow': 'Support',
    'rec.partnersTitle': 'Sponsors, Partners & Press',
    'rec.partnersSub': 'Institutions, coffee fairs, and media outlets that have supported and featured our work.',
    'rec.ctaMenu': 'Explore the Menu',
    'rec.ctaQr': 'Open Mobile QR View',

    // Contact Page
    'contact.eyebrow': 'Contact',
    'contact.title': 'Get in Touch',
    'contact.sub': 'Questions, feedback, or planning a special event? We would love to hear from you!',
    'contact.infoTitle': 'Shop Details',
    'contact.addrLabel': 'Address',
    'contact.phoneLabel': 'Phone / WhatsApp',
    'contact.emailLabel': 'Email',
    'contact.hoursLabel': 'Opening Hours',
    'contact.hoursValue': 'Monday to Sunday: 8:00 AM - 9:00 PM',
    'contact.mapTitle': 'Find us in Mariquita',
    'contact.mapBtn': 'Directions (Google Maps)',
    'contact.formTitle': 'Send Us a Message',
    'contact.nameLabel': 'Name',
    'contact.namePh': 'Your full name',
    'contact.emailInputLabel': 'Email',
    'contact.emailPh': 'you@email.com',
    'contact.msgLabel': 'Message',
    'contact.msgPh': 'How can we help you?',
    'contact.submit': 'Send Message',
    'contact.sending': 'Sending...',
    'contact.demoSuccess': 'Message saved locally (demo mode). For immediate reply please message us on WhatsApp.',
    'contact.success': 'Message sent successfully! We will get back to you shortly.',
    'contact.error': 'We could not send your message right now. Please try WhatsApp or social media.',

    // QR Page
    'qr.fullSite': 'Full website',
    'qr.tagline': 'Specialty coffee · Love in liquid form',
    'qr.hours': 'Mon–Sun · 8:00 AM – 9:00 PM',
    'qr.mapsReviews': '4.7 ★ on Google Maps (+120 reviews)',
    'qr.viewMenu': 'View Full Menu',
    'qr.viewMenuSub': 'Espresso, pour-over, cold drinks & bakery',
    'qr.directions': 'Directions',
    'qr.categoriesTitle': 'Browse by category',
    'qr.featuredTitle': 'Most ordered',
    'qr.pricesCop': 'COP prices',
    'qr.history': 'Our Story',
    'qr.downloadQr': 'Download QR',
    'qr.footerTag': 'Scan & share ·',
    'qr.viewOrder': 'View order',

    // QR Kit Page
    'kit.eyebrow': 'Downloadable Assets',
    'kit.title': 'QR Code Kit · Coloquial',
    'kit.sub': 'Download the official QR code in the size you need to share on mobile or print for tables.',
    'kit.targetLabel': 'QR Destination',
    'kit.copyLink': 'Copy link',
    'kit.copied': 'Link copied',
    'kit.tryQr': 'Try mobile view /qr',
    'kit.download': 'Download'
  }
};

// Direct Spanish -> English lookup for catalog data (names, descriptions, categories, notes, tags, highlights)
const TEXT_EN_MAP: Record<string, string> = {
  // Categories
  'Bebidas Calientes': 'Hot Drinks',
  'Métodos Filtrados': 'Pour-Over Methods',
  'Bebidas Frías': 'Cold Drinks',
  'Repostería y Snacks': 'Bakery & Snacks',
  'Café en Grano': 'Coffee Beans',

  // Product Names
  'Espresso Americano': 'Americano Espresso',
  'Cappuccino Clásico': 'Classic Cappuccino',
  'Latte de Temporada': 'Seasonal Latte',
  'Mocaccino': 'Mocha',
  'AeroPress de Origen': 'Single-Origin AeroPress',
  'Café de Origen Único (V60)': 'Single-Origin Coffee (V60)',
  'Cold Brew Fresa': 'Strawberry Cold Brew',
  'Latte Frío de Vainilla': 'Iced Vanilla Latte',
  'Frappé de Caramelo': 'Caramel Frappé',
  'Pastel de Zanahoria': 'Carrot Cake',
  'Croissant de Mantequilla': 'Butter Croissant',
  'Cheesecake de Frutos Rojos': 'Berry Cheesecake',
  'Café de Origen Fresno — 250 g (En grano)': 'Fresno Origin Coffee — 250 g (Whole Bean)',
  'Café de Origen Fresno — 250 g (Molido)': 'Fresno Origin Coffee — 250 g (Ground)',
  'Café de Origen Fresno — Libra 500 g (En grano)': 'Fresno Origin Coffee — 500 g (Whole Bean)',
  'Café de Origen Fresno — Libra 500 g (Molido)': 'Fresno Origin Coffee — 500 g (Ground)',

  // Product Descriptions
  'Café espresso de origen diluido en agua caliente, de aroma intenso y cuerpo limpio.':
    'Single-origin espresso lengthened with hot water—bold aroma and clean body.',
  'Espresso doble, leche vaporizada sedosa y abundante espuma cremosa.':
    'Double espresso, silky steamed milk, and rich creamy microfoam.',
  'Cremoso latte infusionado con jarabe artesanal y un toque especiado.':
    'Creamy latte infused with house-made syrup and warm spice notes.',
  'Cremoso latte infusionado con jarabe artesanal de temporada y un toque de canela.':
    'Creamy latte infused with house-made seasonal syrup and a touch of cinnamon.',
  'Combinación de espresso de especialidad, chocolate artesanal y leche vaporizada.':
    'Specialty espresso blended with artisan chocolate and steamed milk.',
  'Extracción limpia y aromática que resalta la dulzura natural del grano regional.':
    'Clean, aromatic brew highlighting the natural sweetness of regional beans.',
  'Grano selecto de fincas colombianas de altura, filtrado manual taza a taza.':
    'Selected high-altitude Colombian beans, hand-poured cup by cup.',
  'Grano selecto de fincas colombianas cultivadas en altura, con notas cítricas y florales.':
    'Selected high-altitude Colombian beans with bright citrus and floral notes.',
  'Café extraído en frío durante 18 horas con notas afrutadas y baja acidez.':
    '18-hour cold-extracted coffee with fruity notes and low acidity.',
  'Espresso servido sobre hielo cristalino, leche fresca y jarabe natural de vainilla.':
    'Espresso poured over crystal ice with fresh milk and natural vanilla syrup.',
  'Bebida granizada con café de especialidad, salsa de caramelo y crema batida.':
    'Blended iced specialty coffee topped with caramel sauce and whipped cream.',
  'Húmedo bizcocho artesanal con nueces, especias y glaseado de queso crema.':
    'Moist house-made cake with walnuts, warm spices, and cream cheese frosting.',
  'Receta casera ultra húmeda con nueces, especias y nuestro clásico glaseado de queso crema.':
    'Ultra-moist homemade recipe with walnuts, spices, and classic cream cheese frosting.',
  'Hojaldre crujiente horneado diariamente según receta francesa tradicional.':
    'Flaky pastry baked fresh daily following a traditional French recipe.',
  'Suave tarta de queso con base crocante y coulis natural de bayas.':
    'Smooth cheesecake on a crisp crust finished with natural berry coulis.',
  'Cosecha del norte del Tolima (Fresno), tostado medio en grano entero para moler en casa.':
    'Northern Tolima harvest (Fresno), medium-roast whole beans ready to grind at home.',
  'Tostado medio en grano entero para conservar todo el aroma hasta el momento de moler.':
    'Medium-roast whole beans to lock in peak aroma until you grind.',
  'Café de especialidad de Fresno. Indica tu método (espresso, prensa, V60 o AeroPress) al pedir.':
    'Specialty coffee from Fresno. Tell us your brew method (espresso, press, V60, or AeroPress) when ordering.',
  'Molido al momento para espresso, greca, prensa francesa, V60 o AeroPress.':
    'Freshly ground to order for espresso, moka pot, French press, V60, or AeroPress.',
  'Presentación de libra en grano entero de altura, notas dulces y balanceadas.':
    '500 g bag of high-altitude whole beans with sweet, balanced notes.',
  'Presentación familiar de libra en grano entero de altura, notas dulces y balanceadas.':
    'Family-size 500 g bag of high-altitude whole beans with sweet, balanced notes.',
  'Presentación de libra molida al instante según tu cafetera o método favorito.':
    '500 g bag freshly ground to order for your favorite brewer.',

  // Tags & Highlights
  'Origen Tolima': 'Tolima Origin',
  'Espresso doble': 'Double espresso',
  'Edición de barra': 'Bar special',
  'Cacao artesanal': 'Artisan cocoa',
  'Método ganador': 'Award-winning',
  'Filtrado manual': 'Hand pour-over',
  'Extracción 18h': '18h cold brew',
  'Sobre hielo': 'Over ice',
  'Granizado': 'Blended',
  'Receta de casa': 'House recipe',
  'Horneado diario': 'Baked daily',
  'Repostería fría': 'Chilled pastry',
  'Más pedido': 'Best seller',
  'Recomendado': 'Staff pick',
  'Premiado': 'Awarded',
  'Favorito': 'Favorite',
  'Imperdible': 'Must try',
  'Para llevar': 'Take home',

  // Notes
  Cacao: 'Cocoa',
  Panela: 'Panela',
  Limpio: 'Clean',
  Cremoso: 'Creamy',
  Caramelo: 'Caramel',
  Balanceado: 'Balanced',
  Canela: 'Cinnamon',
  Vainilla: 'Vanilla',
  Dulce: 'Sweet',
  Chocolate: 'Chocolate',
  Avellana: 'Hazelnut',
  Floral: 'Floral',
  'Jugo dulce': 'Sweet juicy',
  Cítrico: 'Citrus',
  'Frutos rojos': 'Red berries',
  Fresa: 'Strawberry',
  Refrescante: 'Refreshing',
  Suave: 'Smooth',
  Indulgente: 'Indulgent',
  Nueces: 'Walnuts',
  'Queso crema': 'Cream cheese',
  Mantequilla: 'Butter',
  Crujiente: 'Crisp',
  'Grano entero': 'Whole bean',
  'Tueste medio': 'Medium roast',
  'Molido al punto': 'Ground to order',
  'Molido al instante': 'Freshly ground',
  'Rinde +40 tazas': 'Makes 40+ cups'
};

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly platformId = inject(PLATFORM_ID);
  readonly lang = signal<LangCode>(this.resolveInitial());
  readonly isEn = computed(() => this.lang() === 'en');

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      effect(() => {
        const current = this.lang();
        document.documentElement.lang = current;
        try {
          localStorage.setItem(STORAGE_KEY, current);
        } catch {
          // ignore storage errors
        }
      });
    }
  }

  private resolveInitial(): LangCode {
    if (!isPlatformBrowser(this.platformId)) return 'es';
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'es' || saved === 'en') return saved;
      const navLangs =
        Array.isArray(navigator.languages) && navigator.languages.length > 0
          ? navigator.languages
          : navigator.language
            ? [navigator.language]
            : [];
      return detectDeviceLanguage(navLangs, 'es');
    } catch {
      return 'es';
    }
  }

  setLang(next: LangCode): void {
    this.lang.set(next);
  }

  t(key: string): string {
    const active = this.lang();
    return TRANSLATIONS[active][key] ?? TRANSLATIONS.es[key] ?? key;
  }

  tText(esText: string): string {
    if (this.lang() === 'es') return esText;
    return TEXT_EN_MAP[esText] ?? esText;
  }
}
