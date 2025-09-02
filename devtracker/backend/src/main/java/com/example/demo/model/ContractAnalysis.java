package com.example.demo.model;

import java.time.LocalDateTime;
import java.util.List;

public class ContractAnalysis {
    private String id;
    private String fileName;
    private String contractType;
    private LocalDateTime analyzedAt;
    private String summary;
    private List<String> keyTerms;
    private List<RiskAssessment> risks;
    private List<Clause> clauses;
    private int riskScore;

    // Constructors
    public ContractAnalysis() {}

    public ContractAnalysis(String fileName, String contractType) {
        this.fileName = fileName;
        this.contractType = contractType;
        this.analyzedAt = LocalDateTime.now();
    }

    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getFileName() { return fileName; }
    public void setFileName(String fileName) { this.fileName = fileName; }

    public String getContractType() { return contractType; }
    public void setContractType(String contractType) { this.contractType = contractType; }

    public LocalDateTime getAnalyzedAt() { return analyzedAt; }
    public void setAnalyzedAt(LocalDateTime analyzedAt) { this.analyzedAt = analyzedAt; }

    public String getSummary() { return summary; }
    public void setSummary(String summary) { this.summary = summary; }

    public List<String> getKeyTerms() { return keyTerms; }
    public void setKeyTerms(List<String> keyTerms) { this.keyTerms = keyTerms; }

    public List<RiskAssessment> getRisks() { return risks; }
    public void setRisks(List<RiskAssessment> risks) { this.risks = risks; }

    public List<Clause> getClauses() { return clauses; }
    public void setClauses(List<Clause> clauses) { this.clauses = clauses; }

    public int getRiskScore() { return riskScore; }
    public void setRiskScore(int riskScore) { this.riskScore = riskScore; }
}
