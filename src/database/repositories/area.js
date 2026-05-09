
function createAreaRepository(db) {

    async function insertMany(areas) {
        if (areas.length === 0) return;
        
        const values = areas.map(a => [a.fwd_code, a.area_name, a.latitude, a.longitude]);

        await db.promise().query(`
            INSERT INTO area (fwd_code, area_name, latitude, longitude)
            VALUES ?
            ON DUPLICATE KEY UPDATE
                latitude = VALUES(latitude),
                longitude = VALUES(longitude)
        `, [values]);
    }

    async function getAll() {
        const [rows] = await db.promise().query(`SELECT * FROM area`);
        return rows;
    }

    return {
        insertMany,
        getAll
    };
}

module.exports = { createAreaRepository };