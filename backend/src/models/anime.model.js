const db = require('../config/database');

class Anime {
    static async getAll() {
        const query = 'SELECT * FROM anime';
        const result = await db.query(query);
        return result.rows;
    }

    static async getByID(id) {
        const query = 'SELECT * FROM anime WHERE id = $1';
        const values = [id];
        const result = await db.query(query, values);
        return result.rows[0];
    }

    static async newAnime({ title, description, release_date, category, status }) {
        const query = 'INSERT INTO anime (title, description, release_date, category, status) VALUES ($1, $2, $3, $4, $5) RETURNING *';
        const values = [title, description, release_date, category, status];
        const result = await db.query(query, values);
        return result.rows[0];
    }

    static async filterAnimeByCategory(category) {
        const query = 'SELECT * FROM anime WHERE category = $1';
        const values = [category];
        const result = await db.query(query, values);
        return result.rows;
    }

    static async searchAnime(title) {
        const query = 'SELECT * FROM anime WHERE title ILIKE $1';
        const values = [`%${title}%`];
        const result = await db.query(query, values);
        return result.rows;
    }

    static async updateAnime(id, { title, description, release_date, category, status }) {
        const result = await db.query('SELECT * FROM anime WHERE id = $1', [id]);

        const anime = result.rows[0];
        const updatedTitle = title || anime.title;
        const updatedDescription = description || anime.description;
        const updatedReleaseDate = release_date || anime.release_date;
        const updatedCategory = category || anime.category;
        const updatedStatus = status || anime.status;

        const updateQuery = 'UPDATE anime SET title = $1, description = $2, release_date = $3, category = $4, status = $5 WHERE id = $6 RETURNING *';
        const updateValues = [updatedTitle, updatedDescription, updatedReleaseDate, updatedCategory, updatedStatus, id];
        const updateResult = await db.query(updateQuery, updateValues);
        return updateResult.rows[0];
    }

    static async filterAnimeByAlphabet( alphabet ) {
        const query = 'SELECT * FROM anime WHERE title ILIKE $1';
        const values = [`${alphabet}%`];
        const result = await db.query(query, values);
        return result.rows;
    }

    static async insertURL(id, url) {
        const result = await db.query('SELECT * FROM anime WHERE id = $1', [id]);

        const updateQuery = 'UPDATE anime SET url = $1 WHERE id = $2 RETURNING *';
        const updateValues = [url, id];
        const updateResult = await db.query(updateQuery, updateValues);
        return updateResult.rows[0];
    }
}

module.exports = Anime;