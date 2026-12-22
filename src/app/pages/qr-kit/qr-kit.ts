import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../services/language.service';

interface QrAsset {
  label: string;
  size: string;
  usage: string;
  href: string;
  filename: string;
  icon: string;
}

@Component({
  selector: 'app-qr-kit',
  imports: [RouterLink],
  templateUrl: './qr-kit.html',
  styleUrl: './qr-kit.css'
})
export class QrKitComponent {
  readonly i18n = inject(LanguageService);
  readonly targetUrl = 'https://coloquial-cafe.vercel.app/qr';
  readonly copied = signal(false);

  readonly assets = computed<QrAsset[]>(() =>
    this.i18n.isEn()
      ? [
          {
            label: 'For Mobile',
            size: '512 × 512 px · PNG',
            usage: 'Ideal for sharing via WhatsApp, stories, and Instagram.',
            href: '/qr-coloquial-mobile.png',
            filename: 'qr-coloquial-mobile.png',
            icon: 'fa-mobile-screen-button'
          },
          {
            label: 'For PC & Presentations',
            size: '1024 × 1024 px · PNG',
            usage: 'Crisp on desktops, slides, and large displays.',
            href: '/qr-coloquial-pc.png',
            filename: 'qr-coloquial-pc.png',
            icon: 'fa-desktop'
          },
          {
            label: 'For Export & Printing',
            size: '2400 × 2400 px · PNG',
            usage: 'High resolution for table tents, flyers, and bar signage.',
            href: '/qr-coloquial-print.png',
            filename: 'qr-coloquial-print.png',
            icon: 'fa-print'
          },
          {
            label: 'Vector (Design / Press)',
            size: 'Infinitely scalable · SVG',
            usage: 'For designers or large-format print production.',
            href: '/qr-coloquial.svg',
            filename: 'qr-coloquial.svg',
            icon: 'fa-vector-square'
          }
        ]
      : [
          {
            label: 'Para Celular',
            size: '512 × 512 px · PNG',
            usage: 'Ideal para compartir por WhatsApp, estados e Instagram.',
            href: '/qr-coloquial-mobile.png',
            filename: 'qr-coloquial-mobile.png',
            icon: 'fa-mobile-screen-button'
          },
          {
            label: 'Para PC y Presentaciones',
            size: '1024 × 1024 px · PNG',
            usage: 'Nítido en computador, diapositivas y pantallas.',
            href: '/qr-coloquial-pc.png',
            filename: 'qr-coloquial-pc.png',
            icon: 'fa-desktop'
          },
          {
            label: 'Para Exportar e Imprimir',
            size: '2400 × 2400 px · PNG',
            usage: 'Alta resolución para habladores de mesa, volantes y barra.',
            href: '/qr-coloquial-print.png',
            filename: 'qr-coloquial-print.png',
            icon: 'fa-print'
          },
          {
            label: 'Vectorial (Diseño / Imprenta)',
            size: 'Escalable sin límite · SVG',
            usage: 'Para diseñadores o impresiones en gran formato.',
            href: '/qr-coloquial.svg',
            filename: 'qr-coloquial.svg',
            icon: 'fa-vector-square'
          }
        ]
  );

  copyTargetUrl(): void {
    if (typeof navigator === 'undefined' || !navigator.clipboard) return;
    navigator.clipboard.writeText(this.targetUrl).then(() => {
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2500);
    }).catch(() => {});
  }
}
