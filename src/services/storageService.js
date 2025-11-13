import { Preferences } from '@capacitor/preferences';

const FAVORITES_KEY = 'favorites';

export const storageService = {
  // Lấy danh sách yêu thích
  async getFavorites() {
    try {
      const { value } = await Preferences.get({ key: FAVORITES_KEY });
      return value ? JSON.parse(value) : [];
    } catch (error) {
      console.error('Error getting favorites:', error);
      return [];
    }
  },

  // Thêm quote vào yêu thích
  async addFavorite(quote) {
    try {
      const favorites = await this.getFavorites();
      const isAlreadyFavorite = favorites.some(fav => fav.id === quote.id);
      
      if (!isAlreadyFavorite) {
        favorites.push(quote);
        await Preferences.set({
          key: FAVORITES_KEY,
          value: JSON.stringify(favorites)
        });
      }
      return favorites;
    } catch (error) {
      console.error('Error adding favorite:', error);
      throw error;
    }
  },

  // Xóa quote khỏi yêu thích
  async removeFavorite(quoteId) {
    try {
      const favorites = await this.getFavorites();
      const updatedFavorites = favorites.filter(fav => fav.id !== quoteId);
      
      await Preferences.set({
        key: FAVORITES_KEY,
        value: JSON.stringify(updatedFavorites)
      });
      return updatedFavorites;
    } catch (error) {
      console.error('Error removing favorite:', error);
      throw error;
    }
  },

  // Kiểm tra quote có phải yêu thích không
  async isFavorite(quoteId) {
    try {
      const favorites = await this.getFavorites();
      return favorites.some(fav => fav.id === quoteId);
    } catch (error) {
      console.error('Error checking favorite:', error);
      return false;
    }
  },

  // Xóa tất cả yêu thích
  async clearFavorites() {
    try {
      await Preferences.remove({ key: FAVORITES_KEY });
    } catch (error) {
      console.error('Error clearing favorites:', error);
      throw error;
    }
  }
};