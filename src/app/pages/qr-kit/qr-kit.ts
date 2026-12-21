import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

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
  readonly targetUrl = 'https://coloquial-cafe.vercel.app/qr';
  readonly copied = signal(false);

  readonly assets: QrAsset[] = [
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
  ];

  copyTargetUrl(): void {
    if (typeof navigator === 'undefined' || !navigator.clipboard) return;
    navigator.clipboard.writeText(this.targetUrl).then(() => {
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2500);
    }).catch(() => {});
  }
}
