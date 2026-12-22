import { Component, input, computed, inject } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { LanguageService } from '../../services/language.service';
import { formatCOP } from '../../utils/currency';
import { CardRopesComponent } from '../card-ropes/card-ropes';

@Component({
  selector: 'app-product-card',
  imports: [CardRopesComponent],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css'
})
export class ProductCardComponent {
  private readonly cart = inject(CartService);
  readonly i18n = inject(LanguageService);

  readonly name = input.required<string>();
  readonly description = input.required<string>();
  readonly price = input.required<string | number>();
  readonly tag = input<string>();
  readonly notes = input<string[]>([]);
  readonly highlight = input<string>();

  readonly formattedPrice = computed(() => formatCOP(this.price()));
  readonly qtyInCart = computed(() => {
    const found = this.cart.items().find((i) => i.name === this.name());
    return found ? found.qty : 0;
  });

  add(): void {
    this.cart.add(this.name(), this.price());
  }

  decrement(): void {
    this.cart.setQty(this.name(), this.qtyInCart() - 1);
  }
}
