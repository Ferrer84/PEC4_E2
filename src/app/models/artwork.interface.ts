export interface Thumbnail {
  lqip: string;
  width: number;
  height: number;
  alt_text: string;
}

export interface Artwork {
  id: number;
  title: string;
  artist_display: string;
  date_display: string;
  image_id: string;
  thumbnail: Thumbnail | null;
  description: string;
  credit_line: string;
}

export interface ArtworkApiResponse {
  data: Artwork[];
}
