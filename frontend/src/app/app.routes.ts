import { Routes } from '@angular/router';
import { Accessibility } from './components/accessibility/accessibility';
import { Quiz } from './components/quiz/quiz';
import { Wiki } from './components/wiki/wiki';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'wiki',
        pathMatch: 'full'
    },
    {
        path: 'wiki',
        component: Wiki
    },
    {
        path: 'quiz',
        component: Quiz
    },
    {
        path: 'accessibility',
        component: Accessibility
    },
    {
        path: '**',
        redirectTo: 'wiki'
    }
];
