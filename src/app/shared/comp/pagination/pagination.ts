import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-pagination',
  imports: [],
  templateUrl: './pagination.html',
  styleUrl: './pagination.scss',
})
export class Pagination {
 totalPages = input.required<number>()
  page = input(0)
  color = input<string | null>(null)

  onChange = output<number>()

  protected get pages(): number[] {
    const windowSize = 3
    let start = Math.max(0, this.page() - 1)
    let end = Math.min(this.totalPages() - 1, start + windowSize - 1)

    if (end - start < windowSize - 1) {
      start = Math.max(0, end - windowSize + 1)
    }

    const pages = []
    for (let i = start; i <= end; i++) {
      pages.push(i)
    }
    return pages
  }

  protected prev(): void {
    if (this.page() > 0) this.onChange.emit(this.page() - 1)
  }

  protected next(): void {
    if (this.page() < this.totalPages() - 1) this.onChange.emit(this.page() + 1)
  }

  protected goTo(p: number): void {
    this.onChange.emit(p)
  }
}
