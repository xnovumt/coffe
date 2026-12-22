import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { MenuService, Product } from '../../services/menu.service';
import { ProductCardComponent } from '../../components/product-card/product-card';
import { DEMO_MENU } from '../../data/demo-menu';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-menu',
  imports: [ProductCardComponent],
  templateUrl: './menu.html',
  styleUrl: './menu.css'
})
export class MenuComponent implements OnInit {
  private readonly menuService = inject(MenuService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  readonly i18n = inject(LanguageService);

  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly menu = signal<Product[]>(DEMO_MENU);
  readonly isDemoMode = signal(false);

  readonly selectedCategory = toSignal(
    this.route.queryParamMap.pipe(map((params) => params.get('cat'))),
    { initialValue: null }
  );

  // Computed state to group menu items by category
  readonly categorizedMenu = computed(() => {
    const items = this.menu();
    const categories: Record<string, Product[]> = {};

    for (const item of items) {
      const cat = item.category;
      if (!categories[cat]) {
        categories[cat] = [];
      }
      categories[cat].push(item);
    }

    return categories;
  });

  readonly categoryNames = computed(() => Object.keys(this.categorizedMenu()));

  readonly visibleCategories = computed(() => {
    const selected = this.selectedCategory();
    const all = this.categoryNames();
    if (selected && all.includes(selected)) {
      return [selected];
    }
    return all;
  });

  ngOnInit(): void {
    this.menuService.getMenu().subscribe({
      next: (data) => {
        if (data && data.length > 0) {
          this.menu.set(data);
        } else {
          this.menu.set(DEMO_MENU);
          this.isDemoMode.set(true);
        }
        this.loading.set(false);
      },
      error: () => {
        this.menu.set(DEMO_MENU);
        this.isDemoMode.set(true);
        this.loading.set(false);
      }
    });
  }

  selectCategory(category: string | null): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: category ? { cat: category } : {},
      replaceUrl: true
    });
  }
}
