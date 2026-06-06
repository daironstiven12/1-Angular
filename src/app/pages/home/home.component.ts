import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SlicePipe } from '@angular/common';
import { MovieService } from '../../services/movie.service';
import { FavoritesService } from '../../services/favorites.service';
import { Movie } from '../../models/movie.model';
import { MovieCardComponent } from '../../components/movie-card/movie-card.component';

@Component({
  selector: 'app-home',
  imports: [MovieCardComponent, RouterLink, SlicePipe],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  private readonly movieService = inject(MovieService);
  private readonly favoritesService = inject(FavoritesService);

  topRated: Movie[] = [];
  actionShows: Movie[] = [];
  dramaShows: Movie[] = [];
  recentShows: Movie[] = [];
  allShows: Movie[] = [];
  heroShow: Movie | null = null;
  loading = true;
  error = false;

  ngOnInit(): void {
    this.movieService.getShows().subscribe({
      next: (shows) => {
        this.allShows = shows;
        this.topRated = shows
          .filter(s => s.rating.average !== null)
          .sort((a, b) => (b.rating.average ?? 0) - (a.rating.average ?? 0))
          .slice(0, 10);

        this.heroShow = this.topRated[0] ?? shows[0];

        this.actionShows = shows
          .filter(s => s.genres.includes('Action') || s.genres.includes('Adventure'))
          .slice(0, 10);

        this.dramaShows = shows
          .filter(s => s.genres.includes('Drama'))
          .slice(0, 10);

        this.recentShows = shows
          .filter(s => s.premiered)
          .sort((a, b) => b.premiered.localeCompare(a.premiered))
          .slice(0, 10);

        this.loading = false;
      },
      error: () => {
        this.error = true;
        this.loading = false;
      }
    });
  }

  isFavorite(movieId: number): boolean {
    return this.favoritesService.isFavorite(movieId);
  }

  onToggleFavorite(movie: Movie): void {
    this.favoritesService.toggle(movie);
  }
}
