import { Injectable, signal } from '@angular/core';
import { Movie } from '../models/movie.model';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private readonly STORAGE_KEY = 'dsmovie_favorites';
  private readonly favoritesSignal = signal<Movie[]>(this.load());

  readonly favorites = this.favoritesSignal.asReadonly();

  private load(): Movie[] {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      if (!data) return [];
      const parsed = JSON.parse(data);
      if (!Array.isArray(parsed)) return [];
      return parsed.map((m: any) => new Movie(m));
    } catch {
      return [];
    }
  }

  private save(movies: Movie[]): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(movies));
    } catch {}
  }

  toggle(movie: Movie): void {
    const list = this.favoritesSignal();
    const idx = list.findIndex(m => m.id === movie.id);
    const updated = idx >= 0
      ? [...list.slice(0, idx), ...list.slice(idx + 1)]
      : [...list, movie];
    this.favoritesSignal.set(updated);
    this.save(updated);
  }

  isFavorite(movieId: number): boolean {
    return this.favoritesSignal().some(m => m.id === movieId);
  }

  remove(movieId: number): void {
    const updated = this.favoritesSignal().filter(m => m.id !== movieId);
    this.favoritesSignal.set(updated);
    this.save(updated);
  }
}
