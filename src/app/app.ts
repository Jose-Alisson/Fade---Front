import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { UserService } from './shared/services/user/use-servicer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  protected readonly title = signal('Fade-Front');

  private router = inject(Router)
  private userService = inject(UserService)


  ngOnInit(): void {
    if(localStorage.getItem('token')!= null){
      this.userService.get().subscribe({
        next: () => {
          this.router.navigate(['dash/lessons'])
        }, 
        error: () => {
          this.router.navigate(['/auth'])
        }
      })
      return
    }
    this.router.navigate(['/auth'])
  }
}
