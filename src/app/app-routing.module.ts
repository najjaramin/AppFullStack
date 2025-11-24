import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AppareilDashboardComponent } from './components/appareil-dashboard/appareil-dashboard.component';

const routes: Routes = [
  { path: '', redirectTo: '/appareils', pathMatch: 'full' },
  { path: 'appareils', component: AppareilDashboardComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
