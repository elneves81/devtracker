package com.example.demo.model;

public class RiskAssessment {
    private String category;
    private String description;
    private String severity; // LOW, MEDIUM, HIGH, CRITICAL
    private String recommendation;

    // Constructors
    public RiskAssessment() {}

    public RiskAssessment(String category, String description, String severity, String recommendation) {
        this.category = category;
        this.description = description;
        this.severity = severity;
        this.recommendation = recommendation;
    }

    // Getters and Setters
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getSeverity() { return severity; }
    public void setSeverity(String severity) { this.severity = severity; }

    public String getRecommendation() { return recommendation; }
    public void setRecommendation(String recommendation) { this.recommendation = recommendation; }
}
