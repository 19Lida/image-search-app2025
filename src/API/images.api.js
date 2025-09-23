import axios from "axios";
const API_URL = "https://api.unsplash.com/search/photos";

export const searchImages = async (query, page = 1, perPage = 12) => {
  try {
    const res = await axios.get(API_URL, {
      headers: {
        Authorization: `Client-ID ${import.meta.env.VITE_UNSPLASH_KEY}`,
      },
      params: {
        query,       
        page,        
        per_page: perPage, 
      },
    });

    return res.data;
  } catch (error) {
    console.error("Помилка при запиті:", error);
    throw error;
  }
};

