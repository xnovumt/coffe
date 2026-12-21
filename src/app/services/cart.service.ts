import { Injectable, signal, computed, effect, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { formatCOP } from '../utils/currency';

export interface CartItem {
  name: string;
  price: number;
  qty: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly whatsappPhone = '573118332970';
  private readonly maxItems = 50;
  private readonly maxQtyPerItem = 99;
  private addedToastTimer: ReturnType<typeof setTimeout> | null = null;

  readonly items = signal<CartItem[]>([]);
  readonly isOpen = signal(false);
  readonly lastAdded = signal<string | null>(null);
  readonly whatsappDirectUrl =
    `https://wa.me/${this.whatsappPhone}?text=${encodeURIComponent('¡Hola Coloquial! Quiero consultar la carta o hacer un pedido.')}`;

  readonly count = computed(() => this.items().reduce((n, i) => n + i.qty, 0));
  readonly total = computed(() => this.items().reduce((s, i) => s + i.price * i.qty, 0));

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      const saved = localStorage.getItem('cart');
      if (saved) {
        this.items.set(this.parseStoredCart(saved));
      }
      effect(() => localStorage.setItem('cart', JSON.stringify(this.items())));
    }
  }

  private parseStoredCart(raw: string): CartItem[] {
    try {
      const parsed: unknown = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];

      const valid: CartItem[] = [];
      for (const entry of parsed) {
        if (valid.length >= this.maxItems) break;
        if (!entry || typeof entry !== 'object') continue;
        const candidate = entry as Record<string, unknown>;
        const name = typeof candidate['name'] === 'string' ? candidate['name'].trim() : '';
        const price = typeof candidate['price'] === 'number' ? candidate['price'] : NaN;
        const qty = typeof candidate['qty'] === 'number' ? candidate['qty'] : NaN;

        if (!name || !Number.isFinite(price) || price <= 0) continue;
        if (!Number.isInteger(qty) || qty < 1 || qty > this.maxQtyPerItem) continue;

        valid.push({ name, price, qty });
      }
      return valid;
    } catch {
      return [];
    }
  }

  add(name: string, price: number | string): void {
    const cleanName = name.trim();
    const p = typeof price === 'number' ? price : Number.parseFloat(price);
    if (!cleanName || !Number.isFinite(p) || p <= 0) return;

    this.items.update((items) => {
      const found = items.find((i) => i.name === cleanName);
      if (found) {
        return items.map((i) =>
          i.name === cleanName ? { ...i, qty: Math.min(i.qty + 1, this.maxQtyPerItem) } : i
        );
      }
      if (items.length >= this.maxItems) return items;
      return [...items, { name: cleanName, price: p, qty: 1 }];
    });

    this.lastAdded.set(cleanName);
    if (this.addedToastTimer) clearTimeout(this.addedToastTimer);
    this.addedToastTimer = setTimeout(() => {
      this.lastAdded.set(null);
    }, 2500);
  }

  setQty(name: string, qty: number): void {
    if (!Number.isFinite(qty) || qty <= 0) { this.remove(name); return; }
    const boundedQty = Math.min(Math.floor(qty), this.maxQtyPerItem);
    this.items.update((items) => items.map((i) => (i.name === name ? { ...i, qty: boundedQty } : i)));
  }

  remove(name: string): void {
    this.items.update((items) => items.filter((i) => i.name !== name));
  }

  clear(): void {
    this.items.set([]);
  }

  open(): void { this.isOpen.set(true); }
  close(): void { this.isOpen.set(false); }

  // Builds the order message and hands off to WhatsApp — no payment gateway required.
  checkoutWhatsApp(): void {
    if (!isPlatformBrowser(this.platformId) || this.items().length === 0) return;
    const lines = this.items().map((i) => `• ${i.qty}x ${i.name} — ${formatCOP(i.price * i.qty)}`);
    const msg = `¡Hola Coloquial! Quiero hacer este pedido:\n${lines.join('\n')}\n\nTotal: ${formatCOP(this.total())} COP`;
    window.open(
      `https://wa.me/${this.whatsappPhone}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    );
  }

  formatPrice(value: number): string {
    return formatCOP(value);
  }
}
