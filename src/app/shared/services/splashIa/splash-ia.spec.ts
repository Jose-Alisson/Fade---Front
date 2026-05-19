import { TestBed } from '@angular/core/testing';

import { SplashIa } from './splash-ia';

describe('SplashIa', () => {
  let service: SplashIa;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SplashIa);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
