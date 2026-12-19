import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, timeout } from 'rxjs';

import { CategoryItem, ClassifyResponse, HealthResponse } from './models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly base = '/api';
  private readonly requestTimeoutMs = 25000;

  health(): Observable<HealthResponse> {
    return this.http
      .get<HealthResponse>(`${this.base}/health`)
      .pipe(timeout(this.requestTimeoutMs));
  }

  listCategories(): Observable<CategoryItem[]> {
    return this.http
      .get<CategoryItem[]>(`${this.base}/categories`)
      .pipe(timeout(this.requestTimeoutMs));
  }

  classify(texto: string): Observable<ClassifyResponse> {
    return this.http
      .post<ClassifyResponse>(`${this.base}/classify`, { texto })
      .pipe(timeout(this.requestTimeoutMs));
  }
}
