package com.example.demo.controller;

import com.example.demo.model.ContractAnalysis;
import com.example.demo.service.ContractAnalysisService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/contracts")
@CrossOrigin(origins = "http://localhost:4200") // Angular dev server
public class ContractController {

    @Autowired
    private ContractAnalysisService analysisService;

    @PostMapping("/analyze")
    public ResponseEntity<?> analyzeContract(@RequestParam("file") MultipartFile file) {
        try {
            if (file.isEmpty()) {
                return ResponseEntity.badRequest().body("Arquivo não pode estar vazio");
            }

            ContractAnalysis analysis = analysisService.analyzeContract(file);
            return ResponseEntity.ok(analysis);

        } catch (IOException e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Erro ao processar arquivo: " + e.getMessage());
            return ResponseEntity.badRequest().body(error);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Erro interno do servidor: " + e.getMessage());
            return ResponseEntity.internalServerError().body(error);
        }
    }

    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        Map<String, String> status = new HashMap<>();
        status.put("status", "OK");
        status.put("service", "Contract Analysis API");
        return ResponseEntity.ok(status);
    }
}
