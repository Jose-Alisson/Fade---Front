import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../shared/services/user/use-servicer';
import { IaRecommendationService } from '../../shared/services/iaRecommendation/ia-recommendation';
import { BehaviorSubject, combineLatest, Observable, of } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { LessonService } from '../../shared/services/lesson/lesson';
import { AsyncPipe, CommonModule, NgTemplateOutlet } from '@angular/common';
import { LessonIa } from "../../shared/comp/lesson-ia/lesson-ia";

@Component({
  selector: 'app-lesson-view',
  imports: [AsyncPipe, NgTemplateOutlet, LessonIa, CommonModule],
  templateUrl: './lesson-view.html',
  styleUrl: './lesson-view.scss',
  host: {
    '[class.view]' : "user.profile == 'STUDENT'"
  }
})
export class LessonView {

  private  $user: Observable<any>
  protected $lesson: Observable<any>
  protected $rocommendations?: Observable<any>

  protected $selected = new BehaviorSubject<any>(null)

  private userService = inject(UserService)
  private lessonService = inject(LessonService)
  private route = inject(ActivatedRoute)
  private router = inject(Router)
  private iaRService = inject(IaRecommendationService)

  protected lessonMerge: any
  protected user: any

  constructor() {
    const id = this.route.snapshot.paramMap.get('id') ?? ''

    this.$user = this.userService.get()
    this.$lesson = this.lessonService.get(id)
    this.$user.pipe(takeUntilDestroyed()).subscribe(user => {
      if (user.profile == 'TEACHER') {
        this.$rocommendations = this.iaRService.listByLesson(id)
      }
    })

    this.$user.pipe(takeUntilDestroyed()).subscribe(data => {
      this.user = data
    })

    combineLatest([this.$lesson, this.$selected])
    .pipe(takeUntilDestroyed())
    .subscribe({
      next: ([lesson, recommendation]) => {
        if(recommendation != null){
          let merge = {
            ...lesson, 
            contents: recommendation.contents,
            tags: recommendation.tags,
            supportResources: recommendation.supportResources,
            objective: recommendation.objective
          }

          this.$lesson = of(merge)
          this.lessonMerge = merge
        }
      }
    })
  }

  apply() {
    if(this.lessonMerge){
      this.lessonService.update(this.lessonMerge.id, this.lessonMerge).subscribe(data => {
        this.router.navigate(['dash'])
      })
    }
  }

  protected select(recommendation: any){
    this.$selected.next(recommendation)
  }

  protected listRecommendations(){
    const id = this.route.snapshot.paramMap.get('id') ?? ''
    this.$rocommendations = this.iaRService.listByLesson(id) 
  }
}
