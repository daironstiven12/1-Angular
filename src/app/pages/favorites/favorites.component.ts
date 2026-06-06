import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FavoritesService } from '../../services/favorites.service';
import { Movie } from '../../models/movie.model';
import { MovieCardComponent } from '../../components/movie-card/movie-card.component';

@Component({
  selector: 'app-favorites',
  imports: [MovieCardComponent, RouterLink],
  templateUrl: './favorites.component.html',
  styleUrl: './favorites.component.css'
})
export class FavoritesComponent {
  private readonly favoritesService = inject(FavoritesService);
  readonly favorites = this.favoritesService.favorites;

  onToggleFavorite(movie: Movie): void {
    this.favoritesService.toggle(movie);
  }
}
