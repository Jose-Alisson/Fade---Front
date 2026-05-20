import { Component, inject, input, output, TemplateRef, ViewChild } from '@angular/core';
import { ModalService } from '../../services/modal/modal.service';
import { InputField } from "../input-field/input-field";
import { SplashIaService } from '../../services/splashIa/splash-ia';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LessonService } from '../../services/lesson/lesson';
import { IaRecommendationService } from '../../services/iaRecommendation/ia-recommendation';

@Component({
  selector: 'app-lesson-ia',
  imports: [InputField, ReactiveFormsModule],
  templateUrl: './lesson-ia.html',
  styleUrl: './lesson-ia.scss',
})
export class LessonIa {

  completed = output<boolean>()

  mode = input.required<'generate' | 'create-with-generate'>()

  lessonId = input<string>()

  private builder = inject(FormBuilder)
  private modalService = inject(ModalService)
  private lessonService = inject(LessonService)
  private splashIAService = inject(SplashIaService)
  private recommendation = inject(IaRecommendationService)

  protected form = this.builder.group({
    title: ['', Validators.required],
    discipline: ['', Validators.required],
    objective: ['', Validators.required],
    summary: ['', Validators.required]
  })

  openModal(m: TemplateRef<any>, context?: any, id?: string) {
    this.modalService.open(m, context, id).closeEvent.subscribe(d => {
      this.reset()
    })
  }

  public generateIaRecommendation(m: TemplateRef<any>, context?: any, id?: string) {
    switch (this.mode()) {
      case 'generate': {
        if (this.lessonId() != undefined) {
          this.splashIAService.view()
          this.recommendation.generateLesson(this.lessonId() ?? '').subscribe({
            next: (recommendation) => {
              this.splashIAService.close()
              this.completed.emit(true)
            }, error: () => {
              this.splashIAService.close()
              this.completed.emit(false)
            }
          })
        }
        break;
      }
      case 'create-with-generate': {
        this.openModal(m, context, id)
        break;
      }
    }
  }

  createLesson() {
    if (this.form.valid) {
      this.lessonService.create({ ...this.form.value }).subscribe({
        next: (data) => {
          this.splashIAService.view()
          this.recommendation.generateLesson(data.id).subscribe({
            next: (recommendation) => {
              this.splashIAService.close()
              this.close()
              this.completed.emit(true)
            }, error: () => {}
          })
        },
        error: (err) => {
          this.setServerErrors(err.error)
        }
      })
    }
  }

  close(){
    this.modalService.close('generate')
    this.reset()
  }
  
  reset(){
    this.form.reset()
  }

  setServerErrors(errors: { field: string, message: string }[]) {
    errors.forEach(({ field, message }) => {
      this.form.get(field)?.setErrors({ serverError: message })
      this.form.get(field)?.markAsTouched()
    })
  }
}
