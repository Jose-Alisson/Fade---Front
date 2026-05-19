import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LessonIa } from './lesson-ia';

describe('LessonIa', () => {
  let component: LessonIa;
  let fixture: ComponentFixture<LessonIa>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LessonIa]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LessonIa);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
