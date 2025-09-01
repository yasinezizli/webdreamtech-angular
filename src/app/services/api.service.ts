import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'application/json'
    });
  }

  // Contact form submission
  submitContactForm(formData: ContactForm): Observable<ApiResponse> {
    return this.http.post<ApiResponse>(
      `${this.apiUrl}/contact`,
      formData,
      { headers: this.getHeaders() }
    );
  }

  // Portfolio items
  getPortfolioItems(): Observable<ApiResponse> {
    return this.http.get<ApiResponse>(`${this.apiUrl}/portfolio`);
  }

  // Services
  getServices(): Observable<ApiResponse> {
    return this.http.get<ApiResponse>(`${this.apiUrl}/services`);
  }

  // Analytics
  trackPageView(page: string): Observable<ApiResponse> {
    return this.http.post<ApiResponse>(
      `${this.apiUrl}/analytics/pageview`,
      { page },
      { headers: this.getHeaders() }
    );
  }
}
