import { createContext, useContext } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getFavourites,
  addFavourite,
  removeFavourite
} from '../api/favouritesApi';

const FavouritesContext = createContext(null);

export const useFavourites = () => {
  return useContext(FavouritesContext);
};

export const FavouritesProvider = ({ children }) => {
  const queryClient = useQueryClient();

  const { data: favourites = [], isPending, isError } = useQuery({
    queryKey: ['favourites'],
    queryFn: getFavourites
  });

  const addMutation = useMutation({
  mutationFn: addFavourite,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['favourites'] });
  }
});

const removeMutation = useMutation({
  mutationFn: removeFavourite,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['favourites'] });
  }
});

  return (
    <FavouritesContext.Provider
    value={{ favourites, isPending, isError, addToFavourites: addMutation.mutate,
    removeFromFavourites: removeMutation.mutate,
    isSaving: addMutation.isPending || removeMutation.isPending,
    mutationError: addMutation.error || removeMutation.error
    }}
    >
    {children}
    </FavouritesContext.Provider>
  );
};