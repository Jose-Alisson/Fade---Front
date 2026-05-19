import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SplashIa } from './splash-ia';

describe('SplashIa', () => {
  let component: SplashIa;
  let fixture: ComponentFixture<SplashIa>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SplashIa]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SplashIa);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
