
function createStationRepository(db) {

    async function insertMany(stations) {
        if (stations.length === 0) return;

        const values = stations.map(s => [
            s.reference,
            s.label,
            s.river_name,
            s.latitude,
            s.longitude
        ]);

        await db.promise().query(`
            INSERT INTO station (station_reference, label, river_name, latitude, longitude)
            VALUES ?
            ON DUPLICATE KEY UPDATE
                label = VALUES(label),
                river_name = VALUES(river_name),
                latitude = VALUES(latitude),
                longitude = VALUES(longitude)
        `, [values]);
    }

    async function getAll() {
        const [rows] = await db.promise().query(`SELECT * FROM station`);
        return rows;
    }

    return {
        insertMany,
        getAll
    };
}

module.exports = { createStationRepository };