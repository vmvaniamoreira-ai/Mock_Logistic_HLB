export type SharePointStatus = 'sucesso' | 'alerta' | 'falha';

export interface SharePointRecord {
  id: string;
  numeroPedido: string;
  dataPedido: string;
  statusAtual: SharePointStatus;
  statusTexto: string;
  etapa1_Embarque: boolean;
  etapa2_NFEntrada: boolean;
  etapa3_CTEEntrada: boolean;
  etapa4_NFSaida: boolean;
  etapa5_MovCte: boolean;
  numeroEmbarqueGerado: string;
  numeroNotaFiscalEntrada: string;
  dataEmissaoNotaEntrada: string;
  fornecedor: string;
  descricaoProduto: string;
  dataColeta: string;
  dataEntrega: string;
  numeroDocumentoCTE: string;
  dataCTE: string;
  nomeTransportadora: string;
  numeroNotaFiscalSaida: string;
  cliente: string;
  cnpjCliente: string;
  dataUltimoLancamento: string;
  responsavel: string;
}
