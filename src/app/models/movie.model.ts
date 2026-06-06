export class Movie {
  id: number;
  name: string;
  summary: string;
  image: { medium: string; original: string } | null;
  rating: { average: number | null };
  genres: string[];
  language: string;
  premiered: string;
  status: string;

  constructor(data: Partial<Movie>) {
    this.id = data.id ?? 0;
    this.name = data.name ?? '';
    this.summary = data.summary ?? '';
    this.image = data.image ?? null;
    this.rating = data.rating ?? { average: null };
    this.genres = data.genres ?? [];
    this.language = data.language ?? '';
    this.premiered = data.premiered ?? '';
    this.status = data.status ?? '';
  }

  get posterUrl(): string {
    return this.image?.medium ?? 'assets/no-poster.jpg';
  }

  get backdropUrl(): string {
    return this.image?.original ?? 'assets/no-backdrop.jpg';
  }

  get year(): string {
    return this.premiered ? this.premiered.substring(0, 4) : '';
  }

  get voteFormatted(): string {
    return this.rating?.average ? this.rating.average.toFixed(1) : 'N/A';
  }

  get summaryPlain(): string {
    return this.summary ? this.summary.replace(/<\/?[^>]+(>|$)/g, '') : 'Sin descripción disponible.';
  }
}
