export interface ClassifyRequest {
  texto: string;
}

export interface ClassifyResponse {
  categoria: string;
  confianca: number | null;
  fonte: 'stub' | 'model' | string;
  aviso: string;
}

export interface CategoryItem {
  nome: string;
  descricao: string;
}

export interface HealthResponse {
  status: string;
  modelo_carregado: boolean;
  fonte: string;
}
