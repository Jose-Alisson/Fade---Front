import { Component, inject, Input, input } from '@angular/core';
import { ControlValueAccessor, FormsModule, NgControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'fade-input-field',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './input-field.html',
  styleUrl: './input-field.scss',
})
export class InputField implements ControlValueAccessor {

  title = input.required<string>()
  placeholder = input('')

  @Input()
  value = ''

  protected onChange?: (value: string) => {}
  protected OnTouched?: () => {}

  private ngControl = inject(NgControl, { optional: true })

  constructor() {
    if (this.ngControl) {
      this.ngControl.valueAccessor = this
    }
  }

  get errors(): string[] {
    const control = this.ngControl?.control
    if (!control?.errors || !control.touched) return []

    return Object.keys(control.errors).map(key => {
      if (key === 'required') return 'Campo obrigatório'
      return control.errors![key]
    })
  }

  get hasError(): boolean {
    const control = this.ngControl?.control
    return !!(control?.invalid && control?.touched)
  }


  writeValue(obj: any): void {
    this.value = obj
  }

  registerOnChange(fn: any): void {
    this.onChange = fn
  }

  registerOnTouched(fn: any): void {
    this.OnTouched = fn
  }

  setDisabledState?(isDisabled: boolean): void {

  }
}
