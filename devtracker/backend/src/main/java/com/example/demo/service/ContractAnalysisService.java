package com.example.demo.service;

import com.example.demo.model.ContractAnalysis;
import com.example.demo.model.RiskAssessment;
import com.example.demo.model.Clause;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Arrays;
import java.util.List;
import java.util.UUID;

@Service
public class ContractAnalysisService {

    public ContractAnalysis analyzeContract(MultipartFile file) throws IOException {
        // Extrair texto do arquivo (simulação)
        String contractText = extractTextFromFile(file);
        
        // Criar análise
        ContractAnalysis analysis = new ContractAnalysis(file.getOriginalFilename(), detectContractType(contractText));
        analysis.setId(UUID.randomUUID().toString());
        
        // Análise simulada - em produção seria integrado com IA
        analysis.setSummary(generateSummary(contractText));
        analysis.setKeyTerms(extractKeyTerms(contractText));
        analysis.setClauses(analyzeClauses(contractText));
        analysis.setRisks(assessRisks(contractText));
        analysis.setRiskScore(calculateRiskScore(analysis.getRisks()));
        
        return analysis;
    }

    private String extractTextFromFile(MultipartFile file) throws IOException {
        // Simulação - em produção usaria Apache Tika ou similar para PDF/DOC
        return new String(file.getBytes());
    }

    private String detectContractType(String text) {
        String lowerText = text.toLowerCase();
        if (lowerText.contains("trabalho") || lowerText.contains("emprego")) {
            return "Contrato de Trabalho";
        } else if (lowerText.contains("locação") || lowerText.contains("aluguel")) {
            return "Contrato de Locação";
        } else if (lowerText.contains("prestação") || lowerText.contains("serviços")) {
            return "Contrato de Prestação de Serviços";
        }
        return "Contrato Geral";
    }

    private String generateSummary(String text) {
        return "Contrato analisado automaticamente. " +
               "Documento contém " + text.length() + " caracteres. " +
               "Principais aspectos identificados: termos contratuais, obrigações das partes e condições gerais.";
    }

    private List<String> extractKeyTerms(String text) {
        return Arrays.asList(
            "Partes contratantes",
            "Objeto do contrato",
            "Prazo de vigência",
            "Valor/Remuneração",
            "Rescisão",
            "Foro/Jurisdição"
        );
    }

    private List<Clause> analyzeClauses(String text) {
        return Arrays.asList(
            new Clause("Prazo", "Prazo de vigência especificado", text.contains("prazo"), "Cláusula presente e bem definida"),
            new Clause("Rescisão", "Condições de rescisão", text.contains("rescisão") || text.contains("rescisao"), "Verificar condições de rescisão"),
            new Clause("Multa", "Cláusula de multa por descumprimento", text.contains("multa"), "Avaliar valores e condições"),
            new Clause("Foro", "Definição de foro competente", text.contains("foro") || text.contains("comarca"), "Verificar jurisdição aplicável")
        );
    }

    private List<RiskAssessment> assessRisks(String text) {
        return Arrays.asList(
            new RiskAssessment("Legal", "Cláusulas abusivas ou ilegais", "MEDIUM", "Revisar cláusulas com advogado"),
            new RiskAssessment("Financeiro", "Valores e condições de pagamento", "LOW", "Condições aparentemente equilibradas"),
            new RiskAssessment("Prazo", "Prazos e vigência do contrato", "LOW", "Prazos definidos adequadamente"),
            new RiskAssessment("Rescisão", "Condições de rescisão antecipada", "MEDIUM", "Avaliar impacto financeiro da rescisão")
        );
    }

    private int calculateRiskScore(List<RiskAssessment> risks) {
        int score = 0;
        for (RiskAssessment risk : risks) {
            switch (risk.getSeverity()) {
                case "LOW": score += 1; break;
                case "MEDIUM": score += 3; break;
                case "HIGH": score += 5; break;
                case "CRITICAL": score += 8; break;
            }
        }
        return score;
    }
}
