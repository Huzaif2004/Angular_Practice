import { Routes } from '@angular/router';
import { Admin } from './admin/admin';
import { Component } from '@angular/core';
import { Dashboard } from './dashboard/dashboard';
import { View } from './view/view';
export const routes: Routes = [
    {
        path:"admin",
        loadComponent:()=>import('./admin/admin').then(m=>m.Admin)
    },
    {
        path:"dashboard",
        loadComponent:()=>import('./dashboard/dashboard').then(m=>m.Dashboard)
    },
    {
        path:"view",
        loadComponent:()=>import('./view/view').then(m=>m.View)
    },
    {
        path:"",
        redirectTo:"dashboard",
        pathMatch:'full'
    }
];
