import { Routes } from '@angular/router';
import { LoginPageComponent } from './Entity/login-page/login-page.component';
import { UserRegisterComponent } from './Entity/user-register/user-register.component';
import { LayOutPageComponent } from './Entity/lay-out-page/lay-out-page.component';
import { DashboardComponent } from './Entity/dashboard/dashboard.component';
import { MovieBookingComponent } from './Entity/movie-booking/movie-booking.component';

export const routes: Routes = [
    {
        path:'',
        redirectTo:'login',
        pathMatch:'full'
    },
    {
        path:'login',
        component:LoginPageComponent
    },
    {
        path:'register',
        component:UserRegisterComponent
    },
    {
        path:'',
        component:LayOutPageComponent,
        children:[
            {
                path:'dashboard',
                component:DashboardComponent
            },
            {
                path:'movie',
                component:MovieBookingComponent,
                title:'Ticket Booking'
            }
        ]
    }
];
