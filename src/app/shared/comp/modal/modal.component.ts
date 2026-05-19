import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, EventEmitter, HostBinding, HostListener, Input, Output, TemplateRef } from '@angular/core';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.scss',
  host: {
  }
})
export class Modal implements AfterViewInit {

  @Input() template!: TemplateRef<any>;

  @Input() context: any = {};

  @Output()
  confirmEvent = new EventEmitter<any>()

  @Output()
  public closeEvent = new EventEmitter()

  @Input()
  active = false

  @Input()
  title = ''

  ngAfterViewInit(): void {
    if(this.context['title']){
      this.title = this.context['title']
    }
  }

  close() {
    this.active = false
    this.closeEvent.emit(false)
    this.confirmEvent.emit(undefined)
  }

  confirm(value: any) {
    this.confirmEvent.next(value)
  }

  toogleActive() {
    this.active = !this.active
  }

  @HostBinding('class.active') get activeClass() {
    return this.active;
  }

  // // modal.component.ts
  // @HostListener('click', ['$event'])
  // onBackdropClick(event: MouseEvent) {
  //   const clickedInside = (event.target as HTMLElement).closest('.modal');
  //   if (!clickedInside) {
  //     // Evita que o clique no backdrop feche automaticamente se você não quiser isso
  //     event.stopPropagation();
  //   }
  // }

}
