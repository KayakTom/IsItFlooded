
function createReadingRepository(db) {

    const insertStatement = db.prepare(`
        INSERT OR IGNORE INTO reading
        (station_reference, date_time, value)
        VALUES (?, ?, ?);
    `);

    function insert(reading) {
        insertStatement.run(
            reading.station_reference,
            reading.date_time,
            reading.value
        );
    }


    const insertManyTransaction = db.transaction((readings) => {
        for (const reading of readings) {
            insert(reading);
        }
    });

    function insertMany(readings) {
        insertManyTransaction(readings);
    }

    function getByReference(reference) {
        return db.prepare(`
            SELECT * FROM reading WHERE station_reference = ?
        `).get(reference);
    }

    function getAll() {
        return db.prepare(`
            SELECT * FROM reading
        `).all();
    }

    return {
        insert,
        insertMany,
        getByReference,
        getAll
    };
}

module.exports = { createReadingRepository };