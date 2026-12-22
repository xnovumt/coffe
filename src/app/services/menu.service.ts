import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Product {
  _id?: string;
  id?: number; // fallback for mock data
  name: string;
  description: string;
  price: number | string;
  category: string;
  tag?: string;
  notes?: string[];
  highlight?: string;
}

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  private readonly http = inject(HttpClient);
  private readonly apiBaseUrl = environment.apiBaseUrl.trim();

  getMenu(): Observable<Product[]> {
    if (!this.apiBaseUrl) {
      return of([]);
    }
    return this.http.get<Product[]>(`${this.apiBaseUrl}/menu`);
  }
}
