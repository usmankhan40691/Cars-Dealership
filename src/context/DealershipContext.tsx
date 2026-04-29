import { createContext, useContext, useEffect, useMemo, useState, useCallback, type ReactNode } from 'react';
import { carService, type CarFilters } from '../services/car.service';
import { localCars } from '../data/localCars';

export interface ApiCar {
  id: number;
  name: string;
  brand: string;
  category: number;
  category_name: string;
  price: number;
  description?: string;
  year: number;
  mileage: string;
  fuel_type: string;
  transmission: string;
  color?: string;
  engine?: string;
  seats: number;
  condition: string;
  is_available: boolean;
  is_featured: boolean;
  average_rating: number;
  review_count: number;
  primary_image?: string;
  created_at: string;
}

interface DealershipContextValue {
  cars: ApiCar[];
  totalCount: number;
  isLoading: boolean;
  error: string | null;
  filters: CarFilters;
  setFilters: (filters: CarFilters) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  refreshCars: () => void;
  usingLocalData: boolean;
}

export const DealershipContext = createContext<DealershipContextValue | null>(null);

// Apply filters/search/pagination to local data
function applyLocalFilters(data: ApiCar[], filters: CarFilters, search: string, page: number) {
  let result = [...data];

  if (search) {
    const q = search.toLowerCase();
    result = result.filter(
      (c) => c.name.toLowerCase().includes(q) || c.brand.toLowerCase().includes(q) || c.category_name.toLowerCase().includes(q),
    );
  }
  if (filters.category) {
    result = result.filter((c) => c.category_name.toLowerCase() === filters.category!.toLowerCase());
  }
  if (filters.brand) {
    result = result.filter((c) => c.brand.toLowerCase().includes(filters.brand!.toLowerCase()));
  }
  if (filters.fuel_type) {
    result = result.filter((c) => c.fuel_type === filters.fuel_type);
  }
  if (filters.transmission) {
    result = result.filter((c) => c.transmission === filters.transmission);
  }
  if (filters.min_price) {
    result = result.filter((c) => c.price >= filters.min_price!);
  }
  if (filters.max_price) {
    result = result.filter((c) => c.price <= filters.max_price!);
  }

  // Sorting
  if (filters.ordering === 'price') result.sort((a, b) => a.price - b.price);
  else if (filters.ordering === '-price') result.sort((a, b) => b.price - a.price);
  else if (filters.ordering === 'name') result.sort((a, b) => a.name.localeCompare(b.name));
  else result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

  const total = result.length;
  const pageSize = 12;
  const start = (page - 1) * pageSize;
  return { items: result.slice(start, start + pageSize), total };
}

export function DealershipProvider({ children }: { children: ReactNode }) {
  const [cars, setCars] = useState<ApiCar[]>(() => {
    // Start with local data immediately so cards show on first render
    const { items } = applyLocalFilters(localCars, {}, '', 1);
    return items;
  });
  const [totalCount, setTotalCount] = useState(() => localCars.length);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<CarFilters>({});
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [usingLocalData, setUsingLocalData] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    const stored = localStorage.getItem('darkMode');
    if (stored !== null) return stored === 'true';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    localStorage.setItem('darkMode', String(darkMode));
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const fetchCars = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const { data } = await carService.getCars({
        ...filters,
        search: searchTerm || undefined,
        page: currentPage,
      });
      const items = data.results ?? data;
      if (items.length > 0) {
        // Merge API cars with local images as fallback (match by name)
        const merged = items.map((apiCar: ApiCar) => {
          if (apiCar.primary_image) return apiCar; // already has image
          const localMatch = localCars.find(
            (l) => l.name === apiCar.name || l.id === apiCar.id
          );
          return {
            ...apiCar,
            primary_image: localMatch?.primary_image || undefined,
          };
        });
        setCars(merged);
        setTotalCount(data.count ?? merged.length);
        setUsingLocalData(false);
      } else {
        // API returned empty — use local filtered data
        const { items: local, total } = applyLocalFilters(localCars, filters, searchTerm, currentPage);
        setCars(local);
        setTotalCount(total);
        setUsingLocalData(true);
      }
    } catch {
      // API unavailable — fall back to local asset data
      const { items, total } = applyLocalFilters(localCars, filters, searchTerm, currentPage);
      setCars(items);
      setTotalCount(total);
      setUsingLocalData(true);
      setError(null); // don't show error — local data works fine
    } finally {
      setIsLoading(false);
    }
  }, [filters, searchTerm, currentPage]);

  useEffect(() => { fetchCars(); }, [fetchCars]);

  const value = useMemo(() => ({
    cars, totalCount, isLoading, error, filters, setFilters,
    searchTerm, setSearchTerm, darkMode, setDarkMode,
    currentPage, setCurrentPage, refreshCars: fetchCars, usingLocalData,
  }), [cars, totalCount, isLoading, error, filters, searchTerm, darkMode, currentPage, usingLocalData, fetchCars]);

  return <DealershipContext.Provider value={value}>{children}</DealershipContext.Provider>;
}

export function useDealership() {
  const ctx = useContext(DealershipContext);
  if (!ctx) throw new Error('useDealership must be used within DealershipProvider');
  return ctx;
}
