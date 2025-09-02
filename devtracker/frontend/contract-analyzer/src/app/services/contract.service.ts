import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ContractAnalysis } from '../models/contract.model';

@Injectable({
  providedIn: 'root'
})
export class ContractService {
  private apiUrl = 'http://localhost:8080/api/contracts';

  constructor(private http: HttpClient) {}

  analyzeContract(file: File): Observable<ContractAnalysis> {
    const formData = new FormData();
    formData.append('file', file);
    
    return this.http.post<ContractAnalysis>(`${this.apiUrl}/analyze`, formData);
  }

  checkHealth(): Observable<any> {
    return this.http.get(`${this.apiUrl}/health`);
  }
}
