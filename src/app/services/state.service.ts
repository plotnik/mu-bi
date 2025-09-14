import { Injectable, inject } from '@angular/core';
import { BilinguaService } from './bilingua.service';

@Injectable({
  providedIn: 'root'
})
export class StateService {
  private bilinguaService = inject(BilinguaService);  

  constructor() {
    // Print ptr value from bilinguaService
    this.bilinguaService.getPtr().subscribe({
      next: (ptrValue) => {
        console.log('ptr value from bilinguaService:', ptrValue);
      },
      error: (error) => {
        console.error('Error getting ptr value:', error);
      }
    });
  }
}
