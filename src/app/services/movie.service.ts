import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { API } from '../core/constants/api.constants';
import { Movie } from '../models/movie.model';
import { SearchResult } from '../interfaces/movie-response.interface';

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  private readonly http = inject(HttpClient);

  getShows(): Observable<Movie[]> {
    return this.http.get<Movie[]>(`${API.BASE_URL}/shows`).pipe(
      map(shows => shows.map(s => new Movie(s)))
    );
  }

  searchShows(query: string): Observable<Movie[]> {
    return this.http.get<SearchResult[]>(`${API.BASE_URL}/search/shows`, {
      params: { q: query }
    }).pipe(
      map(results => results.map(r => new Movie(r.show)))
    );
  }

  getShowById(id: number): Observable<Movie> {
    return this.http.get<Movie>(`${API.BASE_URL}/shows/${id}`).pipe(
      map(show => new Movie(show))
    );
  }
}
