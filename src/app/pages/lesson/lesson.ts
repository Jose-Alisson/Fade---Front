import { Component, inject, OnInit } from '@angular/core';
import { Header } from "../../shared/comp/header/header";
import { UserService } from '../../shared/services/user/use-servicer';
import { LessonService } from '../../shared/services/lesson/lesson';
import { Pagination } from "../../shared/comp/pagination/pagination";
import { InputField } from "../../shared/comp/input-field/input-field";
import { DropDown, DropdownOption } from "../../shared/comp/drop-down/drop-down";
import { Checkbox } from '../../shared/comp/checkbox/checkbox';
import { Modal } from "../../shared/comp/modal/modal.component";
import { ModalService } from '../../shared/services/modal/modal.service';
import { LessonIa } from "../../shared/comp/lesson-ia/lesson-ia";
import { Router } from '@angular/router';
import { FormArray, FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { lastValueFrom, Observable, of, Subject } from 'rxjs';

@Component({
  selector: 'app-lesson',
  imports: [Header, Pagination, InputField, DropDown, Checkbox, LessonIa, ReactiveFormsModule],
  templateUrl: './lesson.html',
  styleUrl: './lesson.scss',
})
export class Lesson implements OnInit {

  protected user: any

  protected $lessons = new Subject<any>()

  protected lessons: any[] = []
  protected pagination: any

  protected disciplines: DropdownOption[] = []
  protected tags: string[] = []

  private userService = inject(UserService)
  private lessonService = inject(LessonService)
  private router = inject(Router)
  private builder = inject(FormBuilder)

  protected search = this.builder.group({
    title: [''],
    discipline: [''],
    tags: this.builder.array([])
  })

  get tagsArray(): FormArray {
    return this.search.get('tags') as FormArray
  }

  ngOnInit(): void {
    this.userService.get().subscribe({
      next: async (me) => {
        this.user = me
        this.listLessons(me)
      }
    })

    this.$lessons.subscribe({
      next: (pageable) => {
        this.lessons = pageable.data
        this.pagination = pageable
      },
      error: (err) => {
        console.log(err)
      }
    })

    this.lessonService.filters().subscribe({
      next: (f) => {
        this.disciplines = f?.disciplines.map((f: string) => ({
          label: f,
          value: f
        }))
        this.tags = f?.tags

        this.tagsArray.clear()
        this.tags.forEach(() => {
          this.tagsArray.push(this.builder.control(false))
        })
      }
    })
  }

  protected async listLessons(me: any) {
    if (me.profile == 'TEACHER') {
      this.$lessons.next(await lastValueFrom(this.lessonService.getByAuthor()))
    } else {
      this.$lessons.next(await lastValueFrom(this.lessonService.list()))
    }
  }

  viewLesson(id: string) {
    this.router.navigate(['dash', 'lesson', id])
  }

  async applyFilter() {
    const selectedTags = this.tags.filter((_, i) => this.tagsArray.at(i).value)
    const filter = {
      ...this.search.value,
      tags: selectedTags
    }
    this.$lessons.next(await lastValueFrom(this.lessonService.list(filter.title, filter.discipline, filter.tags)))
  }
}
