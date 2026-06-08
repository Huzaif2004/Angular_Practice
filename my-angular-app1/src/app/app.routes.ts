import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Interpolation } from './interpolation/interpolation';
import { Propertybinding } from './propertybinding/propertybinding';
import { Eventbinding } from './eventbinding/eventbinding';
import { twoWayBinding } from '@angular/core';
import { Twowaybinding } from './twowaybinding/twowaybinding';
import { NgIf } from './ng-if/ng-if';
import { NgFor } from './ng-for/ng-for';
import { Component1 } from './component1/component1';
import { Component2 } from './component2/component2';
import { UserForm } from './user-form/user-form';
import { Pipes } from './pipes/pipes';
import { Parent } from './parent/parent';
import { Switchdemo } from './switchdemo/switchdemo';

export const routes: Routes = [
    {
        path:"propertybinding",
        component:Propertybinding
    },
    {
        path:"home",
        component:Home
    },
    {
        path:"about",
        component:About
    },
    {
        path:"contact",
        component:Contact
    },
    {
        path:"eventbinding",
        component:Eventbinding
    },
    {
        path:"twowaybinding",
        component:Twowaybinding
    },
    {
        path:"ngIf",
        component:NgIf
    },
    {
        path:"ngFor",
        component:NgFor
    },
    {
        path:"component1",
        component:Component1
    },
    {
        path:"component2",
        component:Component2
    },
    {
        path:"parent",
        component:Parent
    },
    {
        path:"userForm",
        component:UserForm
    },
    {
        path:"pipes",
        component:Pipes
    },
    {
        path:"switchdemo",
        component:Switchdemo
    },
    {
        path:"",
        redirectTo:"home",
        pathMatch:'full',

    },
    {
        path:"interpolation",
        component:Interpolation
    },
    {
        path:"**",
        component:Home
    },


];
