import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../shared/services/auth/auth-service';
import { InputField } from '../../shared/comp/input-field/input-field';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, InputField, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {

  private route = inject(Router)

  private authService = inject(AuthService)
  private form = inject(FormBuilder)

  protected authForm = this.form.group({
    email: [''],
    password: ['']
  })

  login(){
    if(this.authForm.valid){
      const {email, password} = this.authForm.value
      this.authService.login(email?.trim(), password?.trim()).subscribe({

        next: (access: any) => {
          localStorage.setItem('token', access.token)
          this.route.navigate(['dash'])
        },
        error: (error) => {
          if(error.error){
            this.setServerErrors(error.error)
            return
          }

          if(error.status == 403){
            this.authForm.get('password')?.setErrors({  serverError: 'Senha incorreta. Verifique e tente novamente.' })
          }
        }
      })
    }
  }

   setServerErrors(errors: { field: string, message: string }[]) {
    errors?.forEach(({ field, message }) => {
      this.authForm.get(field)?.setErrors({ serverError: message })
      this.authForm.get(field)?.markAsTouched()
    })
  }
}
