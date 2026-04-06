import { useState } from 'react';
import { 
  Search, Filter, ChevronDown, ChevronLeft, ChevronRight, 
  History, RotateCcw, CheckCircle2, AlertTriangle, XCircle,
  CheckSquare, Square
} from 'lucide-react';
import { mockSharepointData } from './data/mockSharepointData';
import './index.css';

const ITEMS_PER_PAGE = 10;

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [showExportOptions, setShowExportOptions] = useState(false);

  const filteredData = mockSharepointData.filter(item => 
    item.numeroPedido.includes(searchTerm) || 
    item.fornecedor.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.max(1, Math.ceil(filteredData.length / ITEMS_PER_PAGE));
  const paginatedData = filteredData.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const renderStatus = (status: string, texto: string) => {
    switch (status) {
      case 'sucesso':
        return (
          <div className="status-badge status-sucesso">
            <CheckCircle2 size={14} /> <span>{texto}</span>
          </div>
        );
      case 'alerta':
        return (
          <div className="status-badge status-alerta">
            <AlertTriangle size={14} /> <span>{texto}</span>
          </div>
        );
      case 'falha':
        return (
          <div className="status-badge status-falha">
            <XCircle size={14} /> <span>{texto}</span>
          </div>
        );
      default:
        return <span>{texto}</span>;
    }
  };

  const renderCheckbox = (checked: boolean) => {
    return checked ? 
      <div className="checkbox-visual"><CheckSquare size={18} color="#10b981" /></div> : 
      <div className="checkbox-visual"><Square size={18} color="#cbd5e1" /></div>;
  };

  return (
    <div className="app-container">
      {/* Header Section */}
      <header className="header">
        <div>
          <h1 className="title">Fila de Processamento</h1>
          <p className="subtitle">Protótipo de Lista SharePoint - Processos Logística</p>
        </div>
        
        <div className="controls-group">
          <div className="search-input-wrapper">
            <Search className="search-icon" size={16} />
            <input 
              type="text" 
              placeholder="Pesquisar pedido ou fornecedor..." 
              className="search-input"
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
            />
          </div>
          
          <button className="btn">
            <Filter size={16} />
            Filtros
          </button>
          
          <div className="dropdown">
            <button 
              onClick={() => setShowExportOptions(!showExportOptions)}
              className="btn btn-primary"
            >
              Exportar
              <ChevronDown size={16} />
            </button>
            
            {showExportOptions && (
              <div className="dropdown-menu">
                <button onClick={() => setShowExportOptions(false)} className="dropdown-item">Exportar para PDF</button>
                <button onClick={() => setShowExportOptions(false)} className="dropdown-item">Exportar para CSV</button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Table Section */}
      <main className="table-card">
        <div className="table-wrapper">
          <table className="sharepoint-table">
            <thead>
              <tr>
                <th>Ações</th>
                <th>Número do Pedido</th>
                <th>Data do pedido</th>
                <th>Status atual</th>
                {/* Etapas fixed widths */}
                <th style={{ textAlign: 'center' }}>Embarque</th>
                <th style={{ textAlign: 'center' }}>NF Entrada</th>
                <th style={{ textAlign: 'center' }}>CTE Entrada</th>
                <th style={{ textAlign: 'center' }}>NF Saída</th>
                <th style={{ textAlign: 'center' }}>Mov Cte</th>
                <th>Nr. Embarque gerado</th>
                <th>Nr. NF Entrada</th>
                <th>Data NF Entrada</th>
                <th>Fornecedor</th>
                <th>Descrição do produto</th>
                <th>Data Coleta</th>
                <th>Data Entrega</th>
                <th>Nr. Doc CTE</th>
                <th>Data CTE</th>
                <th>Nome transportadora</th>
                <th>Nr. NF Saída</th>
                <th>Cliente</th>
                <th>CNPJ Cliente</th>
                <th>Data último lançamento</th>
                <th>Responsável</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="action-buttons">
                      <button title="Histórico" className="btn-icon">
                        <History size={16} />
                      </button>
                      <button title="Reprocessar" className="btn-icon retry">
                        <RotateCcw size={16} />
                      </button>
                    </div>
                  </td>
                  <td style={{ fontWeight: 500 }}>{item.numeroPedido}</td>
                  <td>{item.dataPedido}</td>
                  <td>{renderStatus(item.statusAtual, item.statusTexto)}</td>
                  
                  <td>{renderCheckbox(item.etapa1_Embarque)}</td>
                  <td>{renderCheckbox(item.etapa2_NFEntrada)}</td>
                  <td>{renderCheckbox(item.etapa3_CTEEntrada)}</td>
                  <td>{renderCheckbox(item.etapa4_NFSaida)}</td>
                  <td>{renderCheckbox(item.etapa5_MovCte)}</td>
                  
                  <td>{item.numeroEmbarqueGerado}</td>
                  <td>{item.numeroNotaFiscalEntrada}</td>
                  <td>{item.dataEmissaoNotaEntrada}</td>
                  <td style={{ fontWeight: 500 }}>{item.fornecedor}</td>
                  <td>
                    <div className="truncate-text" title={item.descricaoProduto}>
                      {item.descricaoProduto}
                    </div>
                  </td>
                  <td>{item.dataColeta}</td>
                  <td>{item.dataEntrega}</td>
                  <td>{item.numeroDocumentoCTE}</td>
                  <td>{item.dataCTE}</td>
                  <td>{item.nomeTransportadora}</td>
                  <td>{item.numeroNotaFiscalSaida}</td>
                  <td>
                    <div className="truncate-text" title={item.cliente}>
                      {item.cliente}
                    </div>
                  </td>
                  <td>{item.cnpjCliente}</td>
                  <td>{item.dataUltimoLancamento}</td>
                  <td>{item.responsavel}</td>
                </tr>
              ))}
              {paginatedData.length === 0 && (
                <tr>
                  <td colSpan={24} style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                    Nenhum registro encontrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination Section */}
        <div className="pagination">
          <div className="pagination-info">
            Mostrando <span>{(currentPage - 1) * ITEMS_PER_PAGE + 1}</span> a <span>{Math.min(currentPage * ITEMS_PER_PAGE, filteredData.length)}</span> de <span>{filteredData.length}</span> resultados
          </div>
          
          <div className="pagination-controls">
            <button 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              className="page-btn"
              title="Página Anterior"
            >
              <ChevronLeft size={16} />
            </button>
            
            {Array.from({ length: totalPages }).map((_, i) => (
              <button 
                key={i} 
                onClick={() => setCurrentPage(i + 1)}
                className={`page-btn ${currentPage === i + 1 ? 'active' : ''}`}
              >
                {i + 1}
              </button>
            ))}
            
            <button 
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              className="page-btn"
              title="Próxima Página"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
