import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { environment } from '../../environments/environment';

export interface ContactPayload {
  name: string;
  email: string;
  message: string;
}

export interface ContactResponse {
  ok: boolean;
  delivered: boolean;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private readonly http = inject(HttpClient);
  private readonly apiBaseUrl = environment.apiBaseUrl.trim();

  sendMessage(payload: ContactPayload): Observable<ContactResponse> {
    if (!this.apiBaseUrl) {
      return of({
        ok: true,
        delivered: false,
        message: 'Formulario en modo demostración.'
      });
    }
    return this.http.post<ContactResponse>(`${this.apiBaseUrl}/contact`, payload);
  }
}
