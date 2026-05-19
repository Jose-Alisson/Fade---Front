import { Component, inject, input, Input } from '@angular/core';
import { FormsModule, NgControl, ReactiveFormsModule } from '@angular/forms';

export interface DropdownOption {
  label: string;
  value: string;
}

@Component({
  selector: 'fade-drop-down',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './drop-down.html',
  styleUrl: './drop-down.scss',
})
export class DropDown {
  
  title = input.required<string>()
  placeholder = input('Selecione...')
  options = input.required<DropdownOption[]>()

  @Input()
  value = ''

  protected isDisabled = false

  protected onChange?: (value: string) => void
  protected onTouched?: () => void

  private ngControl = inject(NgControl, { optional: true })

  constructor() {
    if (this.ngControl) {
      this.ngControl.valueAccessor = this
    }
  }

  protected get isValidSelection(): boolean {
    return this.options().some(opt => opt.value === this.value)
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

  protected onSelect(value: string): void {
    this.value = value
    this.onChange && this.onChange(value)
  }
}
