
function createMeasureRepository(db) {

    async function insertMany(measures) {
        if (measures.length === 0) return;

        const values = measures.map(m => [
            m.station_reference,
            m.parameter,
            m.unit_name,
            m.latest_reading,
            m.last_updated_timestamp
        ]);

        await db.promise().query(`
            INSERT INTO measure (station_reference, parameter, unit_name, latest_reading, last_updated_timestamp)
            VALUES ?
            ON DUPLICATE KEY UPDATE
                parameter = VALUES(parameter),
                unit_name = VALUES(unit_name),
                latest_reading = VALUES(latest_reading),
                last_updated_timestamp = VALUES(last_updated_timestamp)
        `, [values]);
    }

    async function getAll() {
        const [rows] = await db.promise().query(`SELECT * FROM measure`);
        return rows;
    }

    return {
        insertMany,
        getAll
    };
}

module.exports = { createMeasureRepository };