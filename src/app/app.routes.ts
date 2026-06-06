import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { DetailComponent } from './pages/detail/detail.component';
import { FavoritesComponent } from './pages/favorites/favorites.component';
import { SearchComponent } from './pages/search/search.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'DsMovie - Inicio' },
  { path: 'movie/:id', component: DetailComponent, title: 'DsMovie - Detalle' },
  { path: 'favorites', component: FavoritesComponent, title: 'DsMovie - Favoritos' },
  { path: 'search', component: SearchComponent, title: 'DsMovie - Búsqueda' },
  { path: '**', redirectTo: '', pathMatch: 'full' }
];
