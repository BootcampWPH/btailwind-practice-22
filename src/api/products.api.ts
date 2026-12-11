
import type { PaginatedProducts, ProductsResponse } from '@/types/product.types';

const PAGE_SIZE = 8;

export async function fetchProducts(page: number): Promise<PaginatedProducts> {
  const skip = (page - 1) * PAGE_SIZE;

  const res = await fetch(
    `https://dummyjson.com/products?limit=${PAGE_SIZE}&skip=${skip}&select=title,description,thumbnail,rating`
  );

  if (!res.ok) {
    throw new Error(`Gagal mengambil produk (status ${res.status})`);
  }

  const data: ProductsResponse = await res.json();

  return {
    page,
    results: data.products,
    total_pages: Math.ceil(data.total / PAGE_SIZE),
  };
}
