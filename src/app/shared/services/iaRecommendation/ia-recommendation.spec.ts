import { TestBed } from '@angular/core/testing';

import { IaRecommendation } from './ia-recommendation';

describe('IaRecommendation', () => {
  let service: IaRecommendation;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(IaRecommendation);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
