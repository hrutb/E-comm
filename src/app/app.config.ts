// import { mergeApplicationConfig } from "@angular/core";
import {ApplicationConfig} from '@angular/core'
import { provideRouter } from '@angular/router'
import { routes } from './app-routing'

export const AppConfig:ApplicationConfig={
   providers:[
       provideRouter(routes)
   ]
}
