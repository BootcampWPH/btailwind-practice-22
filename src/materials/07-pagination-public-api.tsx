import { useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';

import { fetchProducts } from '@/api/products.api';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import type { PaginatedProducts } from '@/types/product.types';

export default function PaginationPublicApi() {

  const [page, setPage] = useState<number>(1);


  const { data, error, isPending, isError, isFetching, isPlaceholderData, refetch } = useQuery<
    PaginatedProducts,
    Error
  >({
    queryKey: ['products', page],
    queryFn: () => fetchProducts(page),

    placeholderData: keepPreviousData,
  });


  if (isPending) return <p className="animate-pulse text-sm">Loading produk...</p>;

  if (isError) {
    return (
      <div className="space-y-2">
        <p className="text-sm text-destructive">{error.message}</p>
        <Button variant="outline" onClick={() => refetch()}>
          Coba Lagi
        </Button>
        {page > 1 && (
          <Button variant="outline" className="ml-2" onClick={() => setPage(1)}>
            Ke Halaman 1
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <ul
        className={`grid gap-3 sm:grid-cols-2 ${isPlaceholderData ? 'opacity-50' : 'opacity-100'}`}
      >
        {data.results.map((product) => (
          <li key={product.id}>
            <Card className="flex h-full gap-3">
              <img src={product.thumbnail} alt="" className="h-20 w-20 rounded object-cover" />
              <div className="min-w-0 text-sm">
                <p className="font-semibold">{product.title}</p>
                <Badge>{product.rating.toFixed(1)}</Badge>
                <p className="mt-1 line-clamp-2 text-muted-foreground">{product.description}</p>
              </div>
            </Card>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap items-center gap-3">
        <Button
          variant="outline"
          onClick={() => setPage((current) => current - 1)}
          disabled={page === 1}
        >
          Previous
        </Button>
        <span className="text-sm">
          Halaman <strong>{page}</strong> dari {data.total_pages}
        </span>
        <Button
          variant="outline"
          onClick={() => setPage((current) => current + 1)}

          disabled={isPlaceholderData || page >= data.total_pages}
        >
          Next
        </Button>
        {isFetching && <Badge>mengambil data...</Badge>}
      </div>
    </div>
  );
}
