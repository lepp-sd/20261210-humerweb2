/*
* File: app.routes.ts
* Author: Lengyel Péter
* Copyright: 2026, Lengyel Péter
* Group: Szoft II-E
* Date: 2026-12-10
* Github: https://github.com/lepp-sd/
* Licenc: MIT
*/



import { Routes } from '@angular/router';
import { HomeComponent } from './home-component/home-component';
import { AboutComponent } from './about-component/about-component';
import { EmployeeComponent } from './employee-component/employee-component';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'home', component: HomeComponent },
    { path: 'about', component: AboutComponent },
    { path: 'employee', component: EmployeeComponent },
];
