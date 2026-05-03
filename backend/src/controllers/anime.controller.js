const AnimeService = require('../services/anime.service')
const { AppError } = require('../middleware/errorHandler');
const { redis } = require ('../config/redis.js')

class AnimeController {
    static async getAllAnimes(req, res, next) {
        try {
            const animes = await AnimeService.getAllAnimes();
            res.status(200).json({
                success: true,
                message: 'Animes retrieved successfully',
                payload: animes,
            });
        } catch (error) {
            next(error);
        }
    }

    static async getAnimeByID(req, res, next) {
        try {
            const { id } = req.params;
            const cacheKey = `anime:${id}`;

            const cached = await redis.get(cacheKey);
            if (cached) {
                return res.status(200).json({
                    success: true,
                    message: 'Anime retrieved (cache hit)',
                    payload: JSON.parse(cached),
                });
            }
            const anime = await AnimeService.getAnimeByID(id);
            await redis.set(cacheKey, JSON.stringify(anime), 'EX', 60)
            res.status(200).json({
                success: true,
                message: 'Anime retrieved (cache miss)',
                payload: anime,
            });
            
        } catch (error) {
            next(error);
        }
    }

    static async newAnime(req, res, next) {
        try {
            const { title, description, release_date, category, status } = req.body;
            const anime = await AnimeService.newAnime({ title, description, release_date, category, status });
            res.status(201).json({
                success: true,
                message: 'Anime created successfully',
                payload: anime,
            });
        } catch (error) {
            next(error);
        }
    }

    static async searchAnime(req, res, next) {
        try {
            const { title } = req.query;
            const anime = await AnimeService.searchAnime(title);
            res.status(200).json({
                success: true,
                message: 'Anime search successful',
                payload: anime,
            });
        } catch (error) {
            next(error);
        }
    }

    static async filterAnimeByAlphabet(req, res, next) {
        try {
            const { alphabet } = req.query;
            const animes = await AnimeService.filterAnimeByAlphabet(alphabet);
            res.status(200).json({
                success: true,
                message: 'Anime filtered by alphabet successfully',
                payload: animes,
            });
        } catch (error) {
            next(error);
        }
    }

    static async filterAnimeByCategory(req, res, next) {
        try {
            const { category } = req.query;
            const animes = await AnimeService.filterAnimeByCatogory(category);
            res.status(200).json({
                success: true,
                message: 'Anime filtered by category successfully',
                payload: animes,
            });
        } catch (error) {
            next(error);
        }
    }

    static async updateAnime(req, res, next) {
        try {
            const { id } = req.params;
            const updateData = req.body;
            const updatedAnime = await AnimeService.updateAnime(id, updateData);
            await redis.del(`user:${email}`);
            res.status(200).json({
                success: true,
                message: 'Anime updated successfully',
                payload: updatedAnime,
            });
        } catch (error) {
            next(error);
        }
    }

    static async insertURL(req, res, next) {
        try {
            const { id } = req.params;
            const { url } = req.body;
            const updatedAnime = await AnimeService.insertURL(id, url);
            res.status(200).json({
                success: true,
                message: 'Anime URL updated successfully',
                payload: updatedAnime,
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = AnimeController;