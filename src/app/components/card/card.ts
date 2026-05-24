import { Component, Input, Output, EventEmitter } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { Artwork } from '../../models/artwork.interface';

@Component({
  selector: 'app-card',
  imports: [MatCardModule],
  templateUrl: './card.html',
  styleUrl: './card.scss'
})
export class Card {
  @Input() artwork!: Artwork;
  @Output() artworkClick = new EventEmitter<number>();

  get imageUrl(): string {
    if (this.artwork.image_id) {
      return `https://www.artic.edu/iiif/2/${this.artwork.image_id}/full/400,/0/default.jpg`;
    }
    return this.artwork.thumbnail?.lqip ?? '';
  }

  onClick(): void {
    this.artworkClick.emit(this.artwork.id);
  }
}
