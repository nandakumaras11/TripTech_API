import pool from '../config/db.js';

const searchLocations = async (req, res) => {
    const { query } = req.query;

    if (!query) {
        return res.status(400).json({ success: false, error: 'Query parameter is required' });
    }

    try {
        // for now this is a simple search from the locations table
        // can be replaced by a more advanced search engine or a third-party API
        const [locations] = await pool.query(
            'SELECT * FROM locations WHERE name LIKE ?',
            [`%${query}%`]
        );

        res.json({ success: true, data: locations });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, error: 'Server error', statusCode: 500 });
    }
};

const getRecentSearches = async (req, res) => {
    const user_id = req.user.id;

    try {
        const [recentSearches] = await pool.query(
            `SELECT l.id, l.name, l.address, l.latitude, l.longitude
            FROM recent_searches rs
            JOIN locations l ON rs.location_id = l.id
            WHERE rs.user_id = ?
            ORDER BY rs.search_timestamp DESC
            LIMIT 10`,
            [user_id]
        );

        res.json({ success: true, data: recentSearches });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, error: 'Server error', statusCode: 500 });
    }
};

export { searchLocations, getRecentSearches };
