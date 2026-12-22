import { Component, computed, inject, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { ImageSliderComponent } from '../../components/image-slider/image-slider';
import { ProductCardComponent } from '../../components/product-card/product-card';
import { CardRopesComponent } from '../../components/card-ropes/card-ropes';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ImageSliderComponent, ProductCardComponent, CardRopesComponent],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {
  private readonly sanitizer = inject(DomSanitizer);
  readonly i18n = inject(LanguageService);

  readonly address = 'Carrera 2ª A #6-90, San Sebastián de Mariquita, Tolima';
  readonly directionsUrl =
    'https://www.google.com/maps/dir/?api=1&destination=Coloquial+Coffee+San+Sebasti%C3%A1n+de+Mariquita+Tolima+Colombia';
  readonly wazeUrl =
    'https://waze.com/ul?q=Coloquial%20Coffee%20Mariquita%20Tolima&navigate=yes';
  readonly reviewsUrl =
    'https://www.google.com/maps/search/?api=1&query=Coloquial+Coffee+Mariquita+Tolima';

  readonly mapMode = signal<'map' | 'satellite'>('map');
  readonly addressCopied = signal(false);

  private readonly embedUrls: Record<'es' | 'en', Record<'map' | 'satellite', SafeResourceUrl>> = {
    es: {
      map: this.sanitizer.bypassSecurityTrustResourceUrl(
        'https://www.google.com/maps?q=Coloquial+Coffee,+Carrera+2A+%236-90,+San+Sebasti%C3%A1n+de+Mariquita,+Tolima,+Colombia&hl=es&t=m&z=17&output=embed'
      ),
      satellite: this.sanitizer.bypassSecurityTrustResourceUrl(
        'https://www.google.com/maps?q=Coloquial+Coffee,+Carrera+2A+%236-90,+San+Sebasti%C3%A1n+de+Mariquita,+Tolima,+Colombia&hl=es&t=k&z=18&output=embed'
      )
    },
    en: {
      map: this.sanitizer.bypassSecurityTrustResourceUrl(
        'https://www.google.com/maps?q=Coloquial+Coffee,+Carrera+2A+%236-90,+San+Sebasti%C3%A1n+de+Mariquita,+Tolima,+Colombia&hl=en&t=m&z=17&output=embed'
      ),
      satellite: this.sanitizer.bypassSecurityTrustResourceUrl(
        'https://www.google.com/maps?q=Coloquial+Coffee,+Carrera+2A+%236-90,+San+Sebasti%C3%A1n+de+Mariquita,+Tolima,+Colombia&hl=en&t=k&z=18&output=embed'
      )
    }
  };

  readonly activeMapUrl = computed(() => this.embedUrls[this.i18n.lang()][this.mapMode()]);
  readonly isOpenNow: boolean = this.computeIsOpenNow();

  setMapMode(mode: 'map' | 'satellite'): void {
    this.mapMode.set(mode);
  }

  copyAddress(): void {
    if (typeof navigator === 'undefined' || !navigator.clipboard) return;
    navigator.clipboard.writeText(this.address).then(() => {
      this.addressCopied.set(true);
      setTimeout(() => this.addressCopied.set(false), 2500);
    });
  }

  private computeIsOpenNow(): boolean {
    try {
      const hourStr = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Bogota',
        hour: 'numeric',
        hour12: false
      }).format(new Date());
      const hour = Number.parseInt(hourStr, 10) % 24;
      return hour >= 8 && hour < 21;
    } catch {
      const hour = new Date().getHours();
      return hour >= 8 && hour < 21;
    }
  }
}
