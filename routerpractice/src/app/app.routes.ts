import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Contactus } from './contactus/contactus';
import { Productlist } from './productlist/productlist';
import { Productdetails } from './productdetails/productdetails';
import { Productreview } from './productreview/productreview';
import { Productspecifications } from './productspecifications/productspecifications';

export const routes: Routes = [
    {
        path:"",
        redirectTo:"home",
        pathMatch:'full'
        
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
        path:"contactus",
        component:Contactus
    },
    {
        path:"products",
        component:Productlist
    },
    {
        path:"products/:id",
        component:Productdetails,
        children:[
            {
                path:"review",
                component:Productreview
            },
            {
                path:"specifications",
                component:Productspecifications
            }
        ]
    },
    {
        path:"**",
        component:Home
    }

];
