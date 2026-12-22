import { Component, computed, inject } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map, startWith } from 'rxjs';
import { NavbarComponent } from './components/navbar/navbar';
import { FooterComponent } from './components/footer/footer';
import { CartDrawerComponent } from './components/cart-drawer/cart-drawer';
import { CartService } from './services/cart.service';
import { LanguageService } from './services/language.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, NavbarComponent, FooterComponent, CartDrawerComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private readonly router = inject(Router);
  readonly cart = inject(CartService);
  readonly i18n = inject(LanguageService);

  private readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
      startWith(this.router.url)
    ),
    { initialValue: this.router.url }
  );

  // Use a focused mobile layout (no full navbar/footer) on the QR hub route.
  readonly isQrRoute = computed(() => {
    const cleanPath = this.currentUrl().split('?')[0].split('#')[0];
    return cleanPath === '/qr' || cleanPath === '/carta';
  });

  readonly isMenuRoute = computed(() => {
    const cleanPath = this.currentUrl().split('?')[0].split('#')[0];
    return cleanPath === '/menu';
  });
}
