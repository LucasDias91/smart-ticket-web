import { DecimalPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TimeoutError } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { ApiService } from '../../core/api.service';
import { DEMO_CATEGORIES, SAMPLE_TICKETS, demoClassify } from '../../core/demo-data';
import { CategoryItem, ClassifyResponse } from '../../core/models';
import { ToastService } from '../../core/toast.service';

@Component({
  selector: 'app-home-page',
  imports: [
    FormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatChipsModule,
    DecimalPipe,
  ],
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss',
})
export class HomePage implements OnInit {
  private readonly api = inject(ApiService);
  private readonly toast = inject(ToastService);

  texto = '';
  loading = signal(false);
  demoMode = signal(false);
  modeloCarregado = signal(false);
  categories = signal<CategoryItem[]>(DEMO_CATEGORIES);
  result = signal<ClassifyResponse | null>(null);
  readonly samples = SAMPLE_TICKETS;
  readonly minLength = 10;
  readonly maxLength = 8000;

  ngOnInit(): void {
    this.api.health().subscribe({
      next: (health) => {
        this.demoMode.set(false);
        this.modeloCarregado.set(health.modelo_carregado);
      },
      error: () => {
        this.demoMode.set(true);
      },
    });

    this.api.listCategories().subscribe({
      next: (categories) => this.categories.set(categories),
      error: () => this.categories.set(DEMO_CATEGORIES),
    });
  }

  useSample(texto: string): void {
    this.texto = texto;
    this.result.set(null);
  }

  classify(): void {
    const texto = this.texto.trim();
    if (texto.length < this.minLength) {
      this.result.set(null);
      this.toast.error(`Descreva o chamado com pelo menos ${this.minLength} caracteres.`);
      return;
    }

    this.loading.set(true);
    this.api.classify(texto).subscribe({
      next: (response) => {
        this.loading.set(false);
        this.demoMode.set(false);
        this.modeloCarregado.set(response.fonte === 'model');
        this.result.set(response);
      },
      error: (error: unknown) => {
        this.loading.set(false);
        const detail = this.apiDetail(error);
        if (detail) {
          this.toast.error(detail);
          return;
        }
        this.demoMode.set(true);
        this.result.set(demoClassify(texto));
        this.toast.info('Sem conexão. Mostrando uma classificação de exemplo.');
      },
    });
  }

  private apiDetail(error: unknown): string | null {
    if (error instanceof TimeoutError) {
      return null;
    }
    if (!(error instanceof HttpErrorResponse) || error.status === 0) {
      return null;
    }
    const body = error.error;
    if (body && typeof body === 'object') {
      const detail = (body as { detail?: unknown }).detail;
      if (typeof detail === 'string' && detail.trim()) {
        return detail;
      }
      if (Array.isArray(detail)) {
        const text = detail
          .map((item) =>
            item && typeof item === 'object' && 'msg' in item ? String(item.msg) : '',
          )
          .filter(Boolean)
          .join(' ');
        if (text) {
          return text;
        }
      }
    }
    if (error.status >= 400 && error.status < 500) {
      return 'Não foi possível classificar este chamado.';
    }
    return null;
  }
}
