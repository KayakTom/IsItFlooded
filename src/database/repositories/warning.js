
function createWarningRepository(db) {

    const insertStatement = db.prepare(`
        INSERT OR REPLACE INTO warning
        (flood_area_id, latitude, longitude, severity)
        VALUES (?, ?, ?, ?);
    `);

    function insert(warning) {
        insertStatement.run(
            warning.flood_area_id,
            warning.latitude,
            warning.longitude,
            warning.severity
        );
    };

    const insertManyTransaction = db.transaction((warnings) => {
        for (const warning of warnings) {
            insert(warning);
        }
    });

    function insertMany(warnings) {
        insertManyTransaction(warnings);
    }

    function getAll() {
        return db.prepare(`
            SELECT * FROM station
        `).all();
    }

    return {
        insert,
        insertMany,
        getAll
    };
}

module.exports = { createWarningRepository };