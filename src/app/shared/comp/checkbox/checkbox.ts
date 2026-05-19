import { Component, inject, input, Input } from '@angular/core';
import { NgControl } from '@angular/forms';

@Component({
  selector: 'fade-checkbox',
  imports: [],
  templateUrl: './checkbox.html',
  styleUrl: './checkbox.scss',
})
export class Checkbox {
  title = input.required<string>()

  @Input()
  value = false

  protected isDisabled = false

  protected onChange?: (value: boolean) => void
  protected onTouched?: () => void

  private ngControl = inject(NgControl, { optional: true })

  constructor() {
    if (this.ngControl) {
      this.ngControl.valueAccessor = this
    }
  }

  protected toggle(): void {
    if (this.isDisabled) return
    this.value = !this.value
    this.onChange && this.onChange(this.value)
    this.onTouched && this.onTouched()
  }

  writeValue(obj: any): void {
    this.value = obj
  }

  registerOnChange(fn: any): void {
    this.onChange = fn
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabled = isDisabled
  }
}
