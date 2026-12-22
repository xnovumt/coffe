import { Component, HostListener, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-cart-drawer',
  imports: [RouterLink],
  templateUrl: './cart-drawer.html',
  styleUrl: './cart-drawer.css'
})
export class CartDrawerComponent {
  readonly cart = inject(CartService);
  readonly i18n = inject(LanguageService);

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.cart.isOpen()) this.cart.close();
  }
}
