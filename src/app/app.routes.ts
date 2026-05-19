import { Routes } from '@angular/router';
import { Auth } from './pages/auth/auth';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Dash } from './pages/dash/dash';
import { Lesson } from './pages/lesson/lesson';
import { LessonView } from './pages/lesson-view/lesson-view';

export const routes: Routes = [
    { path: '', redirectTo: 'auth', pathMatch: 'full' },
    {
        path: 'dash',
        component: Dash,
        children: [
            { path: '', redirectTo: 'lessons', pathMatch: 'full' },
            { path: 'lessons', component: Lesson },
            { path: 'lesson/:id', component: LessonView }
        ]
    },
    {
        path: 'auth',
        component: Auth,
        children: [
            { path: '', redirectTo: 'login', pathMatch: 'full' },
            { path: 'login', component: Login },
            { path: 'register', component: Register }
        ]
    }
];
