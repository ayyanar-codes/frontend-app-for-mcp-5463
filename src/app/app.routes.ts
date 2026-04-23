import { Routes } from '@angular/router';
import { ChatComponent } from './chat/chat/chat.component';
import { HistoryComponent } from './history/history/history.component';
import { LoginComponent } from './auth/login/login.component';

export const routes: Routes = [
    { path: '', redirectTo: 'chat', pathMatch: 'full' },
    { path: 'chat', component: ChatComponent },
    { path: 'history', component: HistoryComponent },
    { path: 'login', component: LoginComponent },
    { path: '**', redirectTo: 'chat' }
];