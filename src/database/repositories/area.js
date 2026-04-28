
function createAreaRepository(db) {

    const insertStatement = db.prepare(`
        INSERT OR REPLACE INTO area
        (fwd_code, latitude, longitude)
        VALUES (?, ?, ?);
    `);

    function insert(area) {
        insertStatement.run(
            area.fwd_code,
            area.latitude,
            area.longitude
        )
    }

    const insertManyTransaction = db.transaction((areas) => {
        for (const area of areas) {
            insert(area);
        }
    });

    function insertMany(areas) {
        insertManyTransaction(areas);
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

module.exports = { createAreaRepository };