import { Routes } from '@angular/router';
import { AdminDashboard } from './admin-features/components/admin-dashboard/admin-dashboard';
import { UserDashboard } from './user-features/components/user-dashboard/user-dashboard';
import { Login } from './components/loginComponent/login';
import { Home } from './components/homeComponent/home';
import { AdminGuard } from './guards/admin-guard';
import { UserGuard } from './guards/user-guard';
import { Register } from './components/register-user/register/register';
import { CreateComplaint } from './user-features/components/create-complaint/create-complaint';
import { ManageComplaint } from './admin-features/components/manage-complaint/manage-complaint';
import { ViewComplaint } from './user-features/components/view-complaint/view-complaint';
import { ListComplaints } from './admin-features/components/list-complaints/list-complaints';
import { ForgotPassword } from './components/forgot-password/forgot-password';

/* ✅ NUEVO IMPORT */
import { Chatbot } from './chatbot/chatbot';

export const routes: Routes = [
    { path: 'admin', component: AdminDashboard, canActivate: [AdminGuard] },
    { path: 'admin/complaints', component: ListComplaints, canActivate: [AdminGuard] },
    { path: 'admin/complaints/:id', component: ManageComplaint, canActivate: [AdminGuard] },

    { path: 'user', component: UserDashboard, canActivate: [UserGuard] },
    { path: 'user/complaint', component: CreateComplaint, canActivate: [UserGuard] },
    { path: 'user/complaints/:id', component: ViewComplaint, canActivate: [UserGuard] },

    { path: 'register', component: Register },
    { path: 'register/:role', redirectTo: 'register' }, // enlaces antiguos
    { path: 'login', component: Login },
    { path: 'forgot-password', component: ForgotPassword },

    /* ✅ RUTA CHATBOT (NO AFECTA NADA EXISTENTE) */
    { path: 'chatbot', component: Chatbot },
    { path: '', component: Home },
    { path: '**', component: Home}
];