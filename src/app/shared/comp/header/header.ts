import { Component, inject, input, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header  {

  protected profile: any = {
    TEACHER: 'Professor',
    STUDENT: 'Aluno'
  }

  public user = input.required<any>()

  private router = inject(Router)

  logout(){
    localStorage.removeItem('token')
    this.router.navigate(['auth'])
  }
}
