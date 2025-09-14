import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class BilinguaService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiBaseUrl;

  getPtr(): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/ptr`);
  }  
}
