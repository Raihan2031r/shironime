const express = require('express');
const router = express.Router();
const { authenticateToken, authorizeAdmin } = require('../middleware/authMiddleware');
const AnimeController = require('../controllers/anime.controller');

router.get('/', AnimeController.getAllAnimes);
router.post('/new', authenticateToken, authorizeAdmin, AnimeController.newAnime);
router.post('/:id/url', authenticateToken, authorizeAdmin, AnimeController.insertURL);
router.get('/search', AnimeController.searchAnime);
router.get('/filter/alphabet', AnimeController.filterAnimeByAlphabet);
router.get('/filter/category', AnimeController.filterAnimeByCategory);
router.put('/:id', authenticateToken, authorizeAdmin, AnimeController.updateAnime);
router.get('/:id', AnimeController.getAnimeByID);

module.exports = router;