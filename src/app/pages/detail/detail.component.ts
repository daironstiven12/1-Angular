import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MovieService } from '../../services/movie.service';
import { FavoritesService } from '../../services/favorites.service';
import { Movie } from '../../models/movie.model';

@Component({
  selector: 'app-detail',
  imports: [],
  templateUrl: './detail.component.html',
  styleUrl: './detail.component.css'
})
export class DetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly movieService = inject(MovieService);
  private readonly favoritesService = inject(FavoritesService);

  show: Movie | null = null;
  isFavorite = false;

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.movieService.getShowById(id).subscribe(data => {
        this.show = data;
        this.isFavorite = this.favoritesService.isFavorite(id);
      });
    }
  }

  toggleFavorite(): void {
    if (this.show) {
      this.favoritesService.toggle(this.show);
      this.isFavorite = this.favoritesService.isFavorite(this.show.id);
    }
  }

  goBack(): void {
    window.history.back();
  }
}
