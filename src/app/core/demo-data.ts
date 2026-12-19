import { CategoryItem, ClassifyResponse } from './models';

export const DEMO_CATEGORIES: CategoryItem[] = [
  {
    nome: 'Roubo / Relatório de disputa',
    descricao: 'Fraude, cobrança não reconhecida ou contestação.',
  },
  {
    nome: 'Serviços de conta bancária',
    descricao: 'Conta corrente, débito, PIX, transferência ou encerramento.',
  },
  {
    nome: 'Cartão de crédito / Cartão pré-pago',
    descricao: 'Fatura, limite, anuidade ou uso do cartão.',
  },
  {
    nome: 'Hipotecas / Empréstimos',
    descricao: 'Financiamento, parcelas, juros ou renegociação.',
  },
  {
    nome: 'Outros',
    descricao: 'Assunto que não se encaixa nas filas principais.',
  },
];

export const SAMPLE_TICKETS: { label: string; texto: string }[] = [
  {
    label: 'Cartão',
    texto: 'Não reconheço essa compra no meu cartão de crédito e a fatura veio com um valor estranho.',
  },
  {
    label: 'Conta',
    texto: 'Tentei fazer um PIX e o valor saiu da conta, mas o destinatário não recebeu.',
  },
  {
    label: 'Empréstimo',
    texto: 'Quero renegociar as parcelas do meu empréstimo porque os juros ficaram altos.',
  },
];

export function demoClassify(texto: string): ClassifyResponse {
  const normalized = texto.toLocaleLowerCase('pt-BR');
  let categoria = 'Outros';
  if (/(cartão|cartao|fatura|limite|anuidade)/.test(normalized)) {
    categoria = 'Cartão de crédito / Cartão pré-pago';
  } else if (/(pix|conta|débito|debito|transfer)/.test(normalized)) {
    categoria = 'Serviços de conta bancária';
  } else if (/(empréstimo|emprestimo|parcela|hipoteca|juros)/.test(normalized)) {
    categoria = 'Hipotecas / Empréstimos';
  } else if (/(não reconheço|nao reconheco|fraude|roubo|disputa)/.test(normalized)) {
    categoria = 'Roubo / Relatório de disputa';
  }

  return {
    categoria,
    confianca: 0.61,
    fonte: 'stub',
    aviso: 'A categoria é uma sugestão automática de triagem e deve ser revisada pelo atendente.',
  };
}
