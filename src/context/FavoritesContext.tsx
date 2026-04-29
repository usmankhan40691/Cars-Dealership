import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { favoriteService } from '../services/favorite.service';
import { useAuth } from './AuthContext';
import { toast } from 'react-toastify';
import type { ApiCar } from './DealershipContext';

export interface Favorite {
  id: number;
  car: ApiCar;
  created_at: string;
}

interface FavoritesContextValue {
  favorites: Favorite[];
  favoriteIds: Set<number>;
  isLoading: boolean;
  toggleFavorite: (car_id: number, car?: ApiCar) => Promise<void>;
  isFavorite: (car_id: number) => boolean;
  refreshFavorites: () => Promise<void>;
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

let nextFavId = 1000;

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [useBackend, setUseBackend] = useState(true);

  const refreshFavorites = async () => {
    if (!isAuthenticated) { setFavorites([]); return; }
    try {
      const { data } = await favoriteService.getFavorites();
      setFavorites(data);
      setUseBackend(true);
    } catch {
      setUseBackend(false);
    }
  };

  useEffect(() => { refreshFavorites(); }, [isAuthenticated]);

  const favoriteIds = new Set(favorites.map((f) => f.car.id));

  const toggleFavorite = async (car_id: number, car?: ApiCar) => {
    setIsLoading(true);
    const alreadyFav = favoriteIds.has(car_id);

    try {
      if (alreadyFav) {
        // Remove
        if (isAuthenticated && useBackend) {
          try {
            await favoriteService.removeFavorite(car_id);
          } catch (err: any) {
            if (err.response?.status !== 404 && err.response?.status !== 400) {
              setUseBackend(false);
            }
          }
        }
        setFavorites((prev) => prev.filter((f) => f.car.id !== car_id));
        toast.info('Removed from favorites.');
      } else {
        // Add
        if (isAuthenticated && useBackend) {
          try {
            const { data } = await favoriteService.addFavorite(car_id);
            setFavorites((prev) => [...prev, data]);
            toast.success('Added to favorites!');
            return;
          } catch (err: any) {
            // 400/404 = car not in DB, fall through to local
            if (err.response?.status !== 400 && err.response?.status !== 404) {
              throw err;
            }
            setUseBackend(false);
          }
        }

        // Local favorite (no backend or car not in DB)
        if (!car) {
          toast.error('Could not add to favorites.');
          return;
        }
        const localFav: Favorite = {
          id: nextFavId++,
          car,
          created_at: new Date().toISOString(),
        };
        setFavorites((prev) => [...prev, localFav]);
        toast.success('Added to favorites!');
      }
    } catch {
      toast.error('Failed to update favorites.');
    } finally {
      setIsLoading(false);
    }
  };

  const isFavorite = (car_id: number) => favoriteIds.has(car_id);

  return (
    <FavoritesContext.Provider value={{ favorites, favoriteIds, isLoading, toggleFavorite, isFavorite, refreshFavorites }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider');
  return ctx;
}
