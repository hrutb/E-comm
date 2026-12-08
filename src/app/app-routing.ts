import { NgModule } from "@angular/core";
import { Routes } from "@angular/router";
import { Electronics } from "./components/electronics/electronics";
import { Fashion } from "./components/fashion/fashion";
import { Home } from './components/home/home';
import { Beauty } from "./components/beauty/beauty";
import { Sports } from "./components/sports/sports";
import { DashboardComponent } from "./components/dashboard/dashboard.component";




export const routes :Routes = [
 {
  path:'',
  redirectTo:'dashboard',
  pathMatch:'full'
 } ,
 {
  path:'electronics',
  component:Electronics
 },


 {
  path:"fashion",
   component:Fashion
  },

 {
    path:'home',
    component:Home
 },

 {
  path:"beauty",
  component:Beauty
 },

 {
  path:'sports',
  component:Sports
 },
 {
  path:"**",
   redirectTo:'dashboard'
 }


]




export class AppRoutingModule{

}



