import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Artwork } from '../../models/artwork.interface';

@Component({
  selector: 'app-grid',
  imports: [],
  templateUrl: './grid.html',
  styleUrl: './grid.scss'
})
export class Grid {
  @Input() artwork!: Artwork;
  @Output() artworkClick = new EventEmitter<number>();

  get imageUrl(): string {
    if (this.artwork.image_id) {
      return `https://www.artic.edu/iiif/2/${this.artwork.image_id}/full/100,/0/default.jpg`;
    }
    return this.artwork.thumbnail?.lqip ?? '';
  }

  onClick(): void {
    this.artworkClick.emit(this.artwork.id);
  }
}
