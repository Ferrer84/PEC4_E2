import { Routes } from '@angular/router';
import { ComponentList } from './components/component-list/component-list';
import { ComponentDetail } from './components/component-detail/component-detail';

export const routes: Routes = [
  { path: '', redirectTo: 'list', pathMatch: 'full' },
  { path: 'list', component: ComponentList },
  { path: 'detail/:id', component: ComponentDetail },
  { path: '**', redirectTo: 'list' }
];
