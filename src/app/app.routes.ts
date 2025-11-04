import { Routes } from '@angular/router';
import {Home} from './pages/home/home';
import {Lists} from './pages/lists/lists';
import {Daily} from './pages/daily/daily';
import {Historique} from './pages/historique/historique';
import {Gages} from './pages/gages/gages';

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'lists', component: Lists},
  { path: 'daily', component: Daily},
  { path: 'history', component: Historique},
  { path: 'challenges', component: Gages}
];
