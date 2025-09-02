package com.example.demo.model;

public class Clause {
    private String type;
    private String content;
    private boolean present;
    private String analysis;

    // Constructors
    public Clause() {}

    public Clause(String type, String content, boolean present, String analysis) {
        this.type = type;
        this.content = content;
        this.present = present;
        this.analysis = analysis;
    }

    // Getters and Setters
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }

    public boolean isPresent() { return present; }
    public void setPresent(boolean present) { this.present = present; }

    public String getAnalysis() { return analysis; }
    public void setAnalysis(String analysis) { this.analysis = analysis; }
}
