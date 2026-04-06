import type { SharePointRecord, SharePointStatus } from '../types/sharepoint';

const falhaMsgs = [
  'Nota mãe não foi localizada',
  'Falha ao importar XML da Nota de Entrada',
  'Erro ao localizar tipo de operação'
];

const alertaMsgs = [
  'Nota com operação TROCA DE ICMS',
  'CTE não localizado'
];

export const mockSharepointData: SharePointRecord[] = Array.from({ length: 20 }).map((_, i) => {
  let statusAtual: SharePointStatus = 'sucesso';
  let statusTexto = 'Finalizado com sucesso';

  // Distribuição mista dos status para que a primeira página contenha todas as variações
  if (i % 3 === 0) {
    statusAtual = 'sucesso';
    statusTexto = 'Finalizado com sucesso';
  } else if (i % 3 === 1) {
    statusAtual = 'alerta';
    statusTexto = alertaMsgs[i % alertaMsgs.length];
  } else {
    statusAtual = 'falha';
    statusTexto = falhaMsgs[i % falhaMsgs.length];
  }

  // Definição das etapas
  let e1 = true;
  let e2 = true;
  let e3 = true;
  let e4 = true;

  // Aplicando lógicas para falhar as etapas correspondentes às mensagens de erro
  if (statusAtual === 'falha') {
    if (statusTexto.includes('Nota de Entrada') || statusTexto.includes('Nota mãe')) {
      e2 = false;
    }
    e4 = false; // Em caso de falha, não segue para saída
  }
  
  if (statusAtual === 'alerta') {
    if (statusTexto.includes('CTE')) {
      e3 = false;
      e4 = false; // Sem CTE normalmente trava a saída
    }
  }

  // Adicionando uma pequena aleatoriedade para ficar mais natural num projeto real, mas mantendo a lógica principal
  if (i === 11 || i === 13) e2 = true; 
  if (i === 14) e3 = false;

  // REGRA DE NEGÓCIO PRINCIPAL ESTABELECIDA
  // Mov Cte (etapa 5) SOMENTE pode ser true se TODAS as etapas anteriores foram concluídas com sucesso.
  const e5 = (e1 && e2 && e3 && e4);
  
  return {
    id: String(i + 1),
    numeroPedido: String(18000 + i),
    dataPedido: '20/03/2026',
    statusAtual,
    statusTexto,
    etapa1_Embarque: e1,
    etapa2_NFEntrada: e2,
    etapa3_CTEEntrada: e3,
    etapa4_NFSaida: e4,
    etapa5_MovCte: e5,
    numeroEmbarqueGerado: String(77770 + i),
    numeroNotaFiscalEntrada: String(433400 + i),
    dataEmissaoNotaEntrada: '13/02/2026',
    fornecedor: ['XPTO', 'YZA', 'KKA', 'Agro do Brasil', 'Fertiliza MS'][i % 5],
    descricaoProduto: ['Fertilizante ABC', 'Fertilizante XXX', 'Fertilizante B', 'Adubo Especial', 'Mix Agrícola'][i % 5],
    dataColeta: '20/03/2026',
    dataEntrega: '22/03/2026',
    numeroDocumentoCTE: String(5453450 + i),
    dataCTE: '20/03/2026',
    nomeTransportadora: ['Rodo X', 'Transp Y', 'ABC Transp', 'Logística Z', 'Transportes BR'][i % 5],
    numeroNotaFiscalSaida: '22/03/2026',
    cliente: ['Agro farma', 'Fazenda X', 'Sítio Y', 'Fazenda Z', 'Grupo Agro'][i % 5],
    cnpjCliente: '99.999.999/9999-99',
    dataUltimoLancamento: '21/03/2026',
    responsavel: ['RPA', 'Maiquis', 'Carlos', 'Ana', 'Sistema Automático'][i % 5]
  };
});
