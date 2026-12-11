import { useInfiniteQuery, type InfiniteData } from '@tanstack/react-query';

import { fetchProducts } from '@/api/products.api';
import { Button } from '@/components/ui/button';
import { Card, CardTitle } from '@/components/ui/card';
import type { PaginatedProducts } from '@/types/product.types';

export default function InfiniteQueryIntro() {
  const {
    data,
    error,
    isPending,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
  } = useInfiniteQuery<PaginatedProducts, Error, InfiniteData<PaginatedProducts>, string[], number>(
    {
      queryKey: ['products', 'infinite'],
      queryFn: ({ pageParam }) => fetchProducts(pageParam),
      initialPageParam: 1,
      getNextPageParam: (lastPage) =>
        lastPage.page < lastPage.total_pages ? lastPage.page + 1 : undefined,
    }
  );

  if (isPending) return <p className="animate-pulse text-sm">Loading...</p>;

  if (isError && !data) {
    return (
      <div className="space-y-2">
        <p className="text-sm text-destructive">{error.message}</p>
        <Button variant="outline" onClick={() => refetch()}>
          Coba Lagi
        </Button>
      </div>
    );
  }

  return (
    <Card>
      <CardTitle>Daftar Produk</CardTitle>

      <ul className="divide-y text-sm">
        {data.pages.map((pageData) =>
          pageData.results.map((product) => (
            <li key={product.id} className="flex justify-between gap-3 py-2">
              <span>{product.title}</span>
              <span className="shrink-0 text-muted-foreground">
                Hal. {pageData.page} · {product.rating.toFixed(1)}
              </span>
            </li>
          ))
        )}
      </ul>

      {isError && <p className="mt-2 text-sm text-destructive">❌ {error.message}</p>}

      <Button
        className="mt-3 w-full"
        onClick={() => fetchNextPage()}
        disabled={!hasNextPage || isFetchingNextPage}
      >
        {isFetchingNextPage
          ? 'Memuat halaman berikutnya...'
          : hasNextPage
            ? 'Muat Lebih Banyak (Load More)'
            : 'Semua data sudah dimuat'}
      </Button>
    </Card>
  );
}
