import { Routes } from '@angular/router';

export const routes: Routes = [

  

  { path: '', loadComponent: () => import('../conferences/conference-list/conference-list').then(m => m.ConferenceList) },
  
 

];