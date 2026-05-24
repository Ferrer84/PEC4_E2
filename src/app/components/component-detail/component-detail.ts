import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatExpansionModule } from '@angular/material/expansion';
import { ArtworkService } from '../../services/artwork';
import { Artwork } from '../../models/artwork.interface';

@Component({
  selector: 'app-component-detail',
  imports: [MatButtonModule, MatExpansionModule],
  templateUrl: './component-detail.html',
  styleUrl: './component-detail.scss'
})
export class ComponentDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private artworkService = inject(ArtworkService);

  artwork: Artwork | undefined;
  imageUrl = '';

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.artwork = this.artworkService.getById(id);
    if (this.artwork?.image_id) {
      this.imageUrl = `https://www.artic.edu/iiif/2/${this.artwork.image_id}/full/843,/0/default.jpg`;
    }
    if (!this.artwork) {
      this.router.navigate(['/list']);
    }
  }

  goBack(): void {
    this.router.navigate(['/list']);
  }
}
