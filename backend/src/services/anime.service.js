const { AppError } = require('../middleware/errorHandler');
const Anime = require('../models/anime.model');

class AnimeService {
    static async getAllAnimes() {
        return await Anime.getAll();
    }

    static async getAnimeByID(id) {
        const anime = await Anime.getByID(id);
        if (!anime) {
            throw new AppError('Anime not found', 404);
        }
        return anime;
    }

    // Sebenernya buat admin doang
    static async newAnime({ title, description, release_date, category, status }) {
        const animeStatus = status || "free";
        return await Anime.newAnime({ title, description, release_date, category, status: animeStatus });
    }

    static async searchAnime(title){
        const anime = await Anime.searchAnime(title);
        if (!anime){
            throw new AppError('Anime not found', 404);
        }
        return anime;
    }

    static async filterAnimeByAlphabet(alphabet){
        return await Anime.filterAnimeByAlphabet(alphabet);
    }

    static async filterAnimeByCatogory(category){
        return await Anime.filterAnimeByCategory(category);
    }

    // Sebenernya buat admin doang
    static async updateAnime(id, updateData){
        const anime = await Anime.getByID(id);
        if (!anime) {
            throw new AppError('Anime not found', 404);
        }
        const updatedAnime = await Anime.updateAnime(id, updateData);
        return updatedAnime;
    }

    // Sebenernya buat admin doang
    static async insertURL(id, url){
        const anime = await Anime.insertURL(id, url);
        if (!anime) {
            throw new AppError('Anime not found', 404);
        }
        return anime;
    } 
}

module.exports = AnimeService;