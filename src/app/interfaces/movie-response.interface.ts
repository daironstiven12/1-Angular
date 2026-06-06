import { Movie } from '../models/movie.model';

export interface SearchResult {
  score: number;
  show: Movie;
}
