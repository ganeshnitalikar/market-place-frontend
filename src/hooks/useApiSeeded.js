import { useQuery } from '@tanstack/react-query';
import { productService } from '../services/product.service';
import { DUMMY_PRODUCTS } from '../data/dummyProducts';

/**
 * Returns true only when the real DB has at least as many products as
 * the dummy dataset.  Starts as false (demo mode) until the check resolves,
 * so pages always show dummy data on first render and switch to real data
 * only when the DB is properly seeded.
 */
export const useApiSeeded = () => {
  const { data } = useQuery({
    queryKey: ['__api-seed-check'],
    queryFn: async () => {
      try {
        const res = await productService.getAll({ limit: 1, page: 1 });
        const total = res?.data?.data?.pagination?.total ?? 0;
        return total >= DUMMY_PRODUCTS.length;
      } catch {
        return false;
      }
    },
    staleTime: 10 * 60 * 1000,
    initialData: false,
    retry: false,
  });
  return data ?? false;
};
