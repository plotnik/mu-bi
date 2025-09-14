import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Pair } from '../pair.model';

@Injectable({
  providedIn: 'root'
})
export class BilinguaService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiBaseUrl;

  getPtr(): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/ptr`);
  }  

  setPtr(ptr: number): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/ptr?n=${ptr}`, {});
  }

  getPars(shift: number): Observable<Pair> {
    return this.http.get<Pair>(`${this.apiUrl}/pars`, { params: { shift: shift } });
  }  

  save(pair: Pair): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/save`, { left: pair.left, right: pair.right } );
  }
}
