import { TestBed } from '@angular/core/testing';

import { BilinguaService } from './bilingua.service';

describe('BilinguaService', () => {
  let service: BilinguaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BilinguaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
