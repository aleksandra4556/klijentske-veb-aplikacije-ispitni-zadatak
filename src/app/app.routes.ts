import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Details } from './details/details';
import { Login } from './login/login';
import { User } from './user/user';
import { Cart } from './cart/cart';
import { Signup } from './signup/signup';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'details/:toyId/cart', component: Cart },
    { path: 'details/:toyId', component: Details },
    { path: 'login', component: Login },
    { path: 'user', component: User },
    { path: 'signup', component: Signup }
];
