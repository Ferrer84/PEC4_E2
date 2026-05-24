import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import { Artwork, ArtworkApiResponse } from '../models/artwork.interface';

@Injectable({ providedIn: 'root' })
export class ArtworkService {
  private http = inject(HttpClient);
  private readonly apiUrl =
    'https://api.artic.edu/api/v1/artworks?fields=id,title,artist_display,date_display,image_id,thumbnail,description,credit_line&limit=10';
  private cachedArtworks: Artwork[] = [];

  getArtworks(): Observable<Artwork[]> {
    if (this.cachedArtworks.length) {
      return of(this.cachedArtworks);
    }
    return this.http.get<ArtworkApiResponse>(this.apiUrl).pipe(
      map(response => response.data),
      tap(artworks => { this.cachedArtworks = artworks; })
    );
  }

  getById(id: number): Artwork | undefined {
    return this.cachedArtworks.find(a => a.id === id);
  }
}
