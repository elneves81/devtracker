# AI Contract Analyzer

🚀 Sistema inteligente para análise automática de contratos usando IA.

## Stack

- **Frontend:** Angular 20 (standalone components)
- **Backend:** Java Spring Boot 3.5.5
- **Análise:** Simulação de IA (expansível para OpenAI/outros LLMs)

## Funcionalidades MVP

- 📄 Upload de contratos (PDF, DOC, TXT)
- 🔍 Extração automática de cláusulas
- ⚠️ Avaliação de riscos e score
- 📊 Resumo inteligente do contrato
- 📋 Análise de termos principais
- 📱 Interface responsiva e intuitiva
- 📤 Exportação de resultados

## Estrutura

```
devtracker/
├── frontend/contract-analyzer/    # Aplicação Angular
├── backend/                       # API Spring Boot
└── README.md                     # Este arquivo
```

## Como rodar

### 1. Backend (Java Spring Boot)
```pwsh
cd backend
./mvnw spring-boot:run
```
O backend rodará em: `http://localhost:8080`

### 2. Frontend (Angular)
```pwsh
cd frontend/contract-analyzer
npm install
ng serve
```
O frontend rodará em: `http://localhost:4200`

## Funcionalidades Implementadas

### Backend
- ✅ API REST para upload e análise
- ✅ Modelos de dados (ContractAnalysis, RiskAssessment, Clause)
- ✅ Serviço de análise simulada
- ✅ CORS configurado para Angular
- ✅ Endpoint de health check

### Frontend
- ✅ Interface drag-and-drop para upload
- ✅ Visualização completa de resultados
- ✅ Cards responsivos para cada seção
- ✅ Score de risco com cores
- ✅ Loading states e error handling
- ✅ Design moderno e intuitivo

## Endpoints da API

- `POST /api/contracts/analyze` - Analisa um contrato
- `GET /api/contracts/health` - Health check

## Próximos Passos

1. **Integração com IA real** (OpenAI, Claude, etc.)
2. **Processamento de PDF/DOC** (Apache Tika)
3. **Banco de dados** para histórico
4. **Autenticação** de usuários
5. **Exportação PDF** dos resultados
6. **Templates** de contratos por área
7. **Dashboard** com estatísticas

## Desenvolvimento

O projeto está configurado para desenvolvimento local:
- Backend com live reload
- Frontend com hot reload
- CORS habilitado entre os serviços

## Observações

- Análise atual é simulada para demonstração
- Pronto para integração com APIs de IA reais
- Estrutura escalável para features futuras
