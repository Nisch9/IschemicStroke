import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AboutComponent } from './about/about.component';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { StudentcrudComponent } from './studentcrud/studentcrud.component';

const routes: Routes = [
  {
    path: '',
    component: LoginComponent,
  },
  {
    path:'about',
    component: AboutComponent,
  },
  {
  path: 'home',
  component: HomeComponent,
  
  },
  {
 
  path: 'register',
  component: RegisterComponent,
  },
  {
 
    path: 'studentcrud',
    component: StudentcrudComponent,
    }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
