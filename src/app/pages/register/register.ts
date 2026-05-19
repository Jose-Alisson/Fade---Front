import { Component, inject } from '@angular/core';
import { InputField } from "../../shared/comp/input-field/input-field";
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from "@angular/forms";
import { DropDown, DropdownOption } from "../../shared/comp/drop-down/drop-down";
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../shared/services/auth/auth-service';
import { UserService } from '../../shared/services/user/use-servicer';

@Component({
  selector: 'app-register',
  imports: [InputField, FormsModule, DropDown, ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {

  options: DropdownOption[] = [
    {
      label: 'Professor',
      value: 'TEACHER'
    },
    {
      label: 'Aluno',
      value: 'STUDENT'
    }
  ]

  private router = inject(Router)
  private form = inject(FormBuilder)
  private userService = inject(UserService)

  protected registerForm = this.form.group({
    name: ['', Validators.required],
    email: ['', Validators.required],
    password: ['', Validators.required],
    intent: ['', Validators.required]
  })

  constructor(){}

  register() {
    if(this.registerForm.valid){
      this.userService.register(this.registerForm.value).subscribe(data => {
        this.router.navigate(['auth', 'login'])
      })
    }
  }
}
