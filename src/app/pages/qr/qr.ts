import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ThemeService } from '../../services/theme.service';
import { CartService } from '../../services/cart.service';
import { MenuService, Product } from '../../services/menu.service';
import { LanguageService } from '../../services/language.service';
import { DEMO_MENU, FEATURED_NAMES } from '../../data/demo-menu';
import { formatCOP } from '../../utils/currency';

@Component({
  selector: 'app-qr',
  imports: [RouterLink],
  templateUrl: './qr.html',
  styleUrl: './qr.css'
})
export class QrComponent implements OnInit {
  private readonly menuService = inject(MenuService);
  readonly themeService = inject(ThemeService);
  readonly cart = inject(CartService);
  readonly i18n = inject(LanguageService);

  readonly whatsappUrl =
    'https://wa.me/573118332970?text=' + encodeURIComponent('¡Hola Coloquial! Quiero hacer una consulta o pedido.');
  readonly mapsUrl = 'https://www.google.com/maps/search/?api=1&query=Carrera+2A+6-90+Mariquita+Tolima';

  readonly products = signal<Product[]>(DEMO_MENU);

  readonly featured = computed(() => {
    const items = this.products();
    const matched = FEATURED_NAMES
      .map((name) => items.find((p) => p.name === name))
      .filter((p): p is Product => Boolean(p));
    return matched.length > 0 ? matched : items.slice(0, 4);
  });

  readonly categories = computed(() => {
    const unique = new Set<string>();
    for (const item of this.products()) {
      unique.add(item.category);
    }
    return Array.from(unique);
  });

  ngOnInit(): void {
    this.menuService.getMenu().subscribe({
      next: (data) => {
        if (data && data.length > 0) {
          this.products.set(data);
        }
      },
      error: () => {
        // Keep local DEMO_MENU seamlessly if API is offline.
      }
    });
  }

  priceLabel(price: number | string): string {
    return formatCOP(price);
  }

  addToCart(product: Product): void {
    this.cart.add(product.name, product.price);
  }
}
