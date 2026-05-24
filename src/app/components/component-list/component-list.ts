import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ArtworkService } from '../../services/artwork';
import { Artwork } from '../../models/artwork.interface';
import { Card } from '../card/card';
import { Grid } from '../grid/grid';

@Component({
  selector: 'app-component-list',
  imports: [
    MatProgressSpinnerModule,
    MatButtonModule,
    MatIconModule,
    Card,
    Grid
  ],
  templateUrl: './component-list.html',
  styleUrl: './component-list.scss'
})
export class ComponentList implements OnInit {
  private artworkService = inject(ArtworkService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  artworks: Artwork[] = [];
  loading = true;
  viewMode: 'cards' | 'table' = 'cards';

  ngOnInit(): void {
    this.artworkService.getArtworks().subscribe({
      next: artworks => {
        this.artworks = artworks;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  setView(mode: 'cards' | 'table'): void {
    this.viewMode = mode;
  }

  navigateTo(id: number): void {
    this.router.navigate(['/detail', id]);
  }
}
