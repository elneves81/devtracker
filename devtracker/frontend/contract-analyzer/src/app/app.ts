import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { ContractService } from './services/contract.service';
import { ContractAnalysis } from './models/contract.model';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule, HttpClientModule],
  providers: [ContractService],
  template: `
    <div class="container">
      <header>
        <h1>🚀 AI Contract Analyzer</h1>
        <p>Sistema inteligente para análise de contratos</p>
      </header>

      <main>
        <!-- Upload Section -->
        <section class="upload-section" *ngIf="!analysis()">
          <div class="upload-area" 
               (drop)="onFileDropped($event)" 
               (dragover)="onDragOver($event)"
               (dragleave)="onDragLeave($event)"
               [class.drag-over]="dragOver()">
            
            <div class="upload-content">
              <div class="upload-icon">📄</div>
              <h3>Arraste seu contrato aqui</h3>
              <p>ou clique para selecionar</p>
              <input type="file" 
                     #fileInput 
                     (change)="onFileSelected($event)"
                     accept=".pdf,.doc,.docx,.txt"
                     style="display: none;">
              <button class="btn-primary" (click)="fileInput.click()">
                Selecionar Arquivo
              </button>
            </div>
          </div>

          <div class="file-info" *ngIf="selectedFile()">
            <p><strong>Arquivo selecionado:</strong> {{ selectedFile()?.name }}</p>
            <button class="btn-analyze" 
                    (click)="analyzeContract()" 
                    [disabled]="loading()">
              {{ loading() ? 'Analisando...' : 'Analisar Contrato' }}
            </button>
          </div>
        </section>

        <!-- Loading -->
        <section class="loading" *ngIf="loading()">
          <div class="spinner"></div>
          <p>Analisando contrato com IA...</p>
        </section>

        <!-- Results Section -->
        <section class="results" *ngIf="analysis() && !loading()">
          <div class="results-header">
            <h2>📊 Análise Concluída</h2>
            <div class="results-actions">
              <button class="btn-secondary" (click)="resetAnalysis()">Nova Análise</button>
              <button class="btn-primary" (click)="exportResults()">Exportar PDF</button>
            </div>
          </div>

          <div class="analysis-grid">
            <!-- Summary Card -->
            <div class="card summary-card">
              <h3>📝 Resumo</h3>
              <p>{{ analysis()?.summary }}</p>
              <div class="metadata">
                <span><strong>Tipo:</strong> {{ analysis()?.contractType }}</span>
                <span><strong>Analisado em:</strong> {{ formatDate(analysis()?.analyzedAt) }}</span>
              </div>
            </div>

            <!-- Risk Score Card -->
            <div class="card risk-card">
              <h3>⚠️ Score de Risco</h3>
              <div class="risk-score" [class]="getRiskClass(analysis()?.riskScore)">
                {{ analysis()?.riskScore }}
              </div>
              <p class="risk-description">{{ getRiskDescription(analysis()?.riskScore) }}</p>
            </div>

            <!-- Key Terms -->
            <div class="card terms-card">
              <h3>🔑 Termos Principais</h3>
              <div class="terms-list">
                <span class="term" *ngFor="let term of analysis()?.keyTerms">{{ term }}</span>
              </div>
            </div>

            <!-- Clauses Analysis -->
            <div class="card clauses-card">
              <h3>📋 Análise de Cláusulas</h3>
              <div class="clause" *ngFor="let clause of analysis()?.clauses">
                <div class="clause-header">
                  <span class="clause-type">{{ clause.type }}</span>
                  <span class="clause-status" [class.present]="clause.present" [class.missing]="!clause.present">
                    {{ clause.present ? '✅ Presente' : '❌ Ausente' }}
                  </span>
                </div>
                <p class="clause-analysis">{{ clause.analysis }}</p>
              </div>
            </div>

            <!-- Risk Assessment -->
            <div class="card risks-card">
              <h3>🛡️ Avaliação de Riscos</h3>
              <div class="risk" *ngFor="let risk of analysis()?.risks">
                <div class="risk-header">
                  <span class="risk-category">{{ risk.category }}</span>
                  <span class="risk-severity" [class]="'severity-' + risk.severity.toLowerCase()">
                    {{ risk.severity }}
                  </span>
                </div>
                <p class="risk-description">{{ risk.description }}</p>
                <p class="risk-recommendation"><strong>Recomendação:</strong> {{ risk.recommendation }}</p>
              </div>
            </div>
          </div>
        </section>

        <!-- Error Section -->
        <section class="error" *ngIf="error()">
          <div class="error-card">
            <h3>❌ Erro na Análise</h3>
            <p>{{ error() }}</p>
            <button class="btn-secondary" (click)="resetAnalysis()">Tentar Novamente</button>
          </div>
        </section>
      </main>
    </div>
  `,
  styles: [`
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }

    header {
      text-align: center;
      margin-bottom: 40px;
    }

    header h1 {
      color: #2c3e50;
      margin-bottom: 10px;
    }

    header p {
      color: #7f8c8d;
      font-size: 1.1em;
    }

    /* Upload Section */
    .upload-section {
      margin-bottom: 40px;
    }

    .upload-area {
      border: 3px dashed #bdc3c7;
      border-radius: 12px;
      padding: 60px 20px;
      text-align: center;
      transition: all 0.3s ease;
      cursor: pointer;
    }

    .upload-area.drag-over {
      border-color: #3498db;
      background-color: #f8f9fa;
    }

    .upload-icon {
      font-size: 4em;
      margin-bottom: 20px;
    }

    .upload-area h3 {
      color: #2c3e50;
      margin-bottom: 10px;
    }

    .upload-area p {
      color: #7f8c8d;
      margin-bottom: 20px;
    }

    /* Buttons */
    .btn-primary, .btn-secondary, .btn-analyze {
      padding: 12px 24px;
      border: none;
      border-radius: 8px;
      font-size: 1em;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .btn-primary {
      background-color: #3498db;
      color: white;
    }

    .btn-primary:hover {
      background-color: #2980b9;
    }

    .btn-secondary {
      background-color: #95a5a6;
      color: white;
    }

    .btn-analyze {
      background-color: #e74c3c;
      color: white;
      font-size: 1.1em;
      padding: 15px 30px;
    }

    .btn-analyze:disabled {
      background-color: #bdc3c7;
      cursor: not-allowed;
    }

    .file-info {
      text-align: center;
      margin-top: 20px;
    }

    /* Loading */
    .loading {
      text-align: center;
      padding: 60px 20px;
    }

    .spinner {
      width: 50px;
      height: 50px;
      border: 5px solid #f3f3f3;
      border-top: 5px solid #3498db;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin: 0 auto 20px;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    /* Results */
    .results-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 30px;
    }

    .results-actions {
      display: flex;
      gap: 10px;
    }

    .analysis-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
      gap: 20px;
    }

    .card {
      background: white;
      border-radius: 12px;
      padding: 24px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      border: 1px solid #e1e8ed;
    }

    .card h3 {
      color: #2c3e50;
      margin-bottom: 16px;
      border-bottom: 2px solid #ecf0f1;
      padding-bottom: 8px;
    }

    /* Risk Score */
    .risk-score {
      font-size: 3em;
      font-weight: bold;
      text-align: center;
      margin: 20px 0;
      padding: 20px;
      border-radius: 8px;
    }

    .risk-score.low { background-color: #d5f4e6; color: #27ae60; }
    .risk-score.medium { background-color: #ffeaa7; color: #f39c12; }
    .risk-score.high { background-color: #fab1a0; color: #e17055; }

    /* Terms */
    .terms-list {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .term {
      background-color: #3498db;
      color: white;
      padding: 6px 12px;
      border-radius: 20px;
      font-size: 0.9em;
    }

    /* Clauses */
    .clause {
      margin-bottom: 16px;
      padding: 12px;
      border-left: 4px solid #ecf0f1;
      background-color: #f8f9fa;
    }

    .clause-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 8px;
    }

    .clause-type {
      font-weight: bold;
      color: #2c3e50;
    }

    .clause-status.present {
      color: #27ae60;
    }

    .clause-status.missing {
      color: #e74c3c;
    }

    /* Risks */
    .risk {
      margin-bottom: 16px;
      padding: 12px;
      border-radius: 8px;
      background-color: #f8f9fa;
    }

    .risk-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 8px;
    }

    .severity-low { background-color: #27ae60; color: white; padding: 4px 8px; border-radius: 4px; }
    .severity-medium { background-color: #f39c12; color: white; padding: 4px 8px; border-radius: 4px; }
    .severity-high { background-color: #e74c3c; color: white; padding: 4px 8px; border-radius: 4px; }
    .severity-critical { background-color: #8e44ad; color: white; padding: 4px 8px; border-radius: 4px; }

    /* Error */
    .error-card {
      background-color: #fff5f5;
      border: 1px solid #fed7d7;
      border-radius: 8px;
      padding: 20px;
      text-align: center;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .analysis-grid {
        grid-template-columns: 1fr;
      }

      .results-header {
        flex-direction: column;
        gap: 15px;
        align-items: stretch;
      }
    }
  `],
})
export class App {
  protected readonly title = signal('AI Contract Analyzer');
  protected readonly selectedFile = signal<File | null>(null);
  protected readonly loading = signal(false);
  protected readonly analysis = signal<ContractAnalysis | null>(null);
  protected readonly error = signal<string | null>(null);
  protected readonly dragOver = signal(false);

  constructor(private contractService: ContractService) {}

  onFileDropped(event: DragEvent) {
    event.preventDefault();
    this.dragOver.set(false);
    
    const files = event.dataTransfer?.files;
    if (files && files.length > 0) {
      this.selectedFile.set(files[0]);
    }
  }

  onDragOver(event: DragEvent) {
    event.preventDefault();
    this.dragOver.set(true);
  }

  onDragLeave(event: DragEvent) {
    event.preventDefault();
    this.dragOver.set(false);
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile.set(file);
    }
  }

  analyzeContract() {
    const file = this.selectedFile();
    if (!file) return;

    this.loading.set(true);
    this.error.set(null);

    this.contractService.analyzeContract(file).subscribe({
      next: (result) => {
        this.analysis.set(result);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Erro ao analisar contrato. Verifique se o backend está rodando.');
        this.loading.set(false);
        console.error('Error:', err);
      }
    });
  }

  resetAnalysis() {
    this.analysis.set(null);
    this.selectedFile.set(null);
    this.error.set(null);
  }

  exportResults() {
    // Implementar exportação para PDF
    alert('Funcionalidade de exportação será implementada em breve!');
  }

  formatDate(dateString: string | undefined): string {
    if (!dateString) return '';
    return new Date(dateString).toLocaleString('pt-BR');
  }

  getRiskClass(score: number | undefined): string {
    if (!score) return 'low';
    if (score <= 5) return 'low';
    if (score <= 10) return 'medium';
    return 'high';
  }

  getRiskDescription(score: number | undefined): string {
    if (!score) return '';
    if (score <= 5) return 'Baixo risco identificado';
    if (score <= 10) return 'Risco moderado - atenção necessária';
    return 'Alto risco - revisão urgente recomendada';
  }
}
