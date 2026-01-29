import { Artwork } from "../types/artwork";

export interface ApiResponse {
  data: Artwork[];
  pagination: {
    total: number;
    current_page: number;
  };
}

export const fetchArtworks = async (
  page: number
): Promise<ApiResponse> => {
  const res = await fetch(
    `https://api.artic.edu/api/v1/artworks?page=${page}`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch artworks");
  }

  return res.json();
};
