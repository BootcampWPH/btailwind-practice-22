export interface Product {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
  rating: number;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
}


export interface PaginatedProducts {
  page: number;
  results: Product[];
  total_pages: number;
}
