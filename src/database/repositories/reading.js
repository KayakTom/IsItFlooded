// this repository module creates an interface with prepared statements that can talk with the database's station table. 
// makes it safer than copying raw SQL everywhere.

function createReadingRepository(db) {

    const insertStatement = db.prepare(`
        INSERT OR IGNORE INTO reading
        (station_reference, timestamp, value)
        VALUES (?, ?, ?);
    `);

    function insert(reading) {
        insertStatement.run(
            reading.station_reference,
            reading.timestamp,
            reading.value
        );
    }

    // sqlite likes prepared transactions when inserting many
    // it is better for performance and eliminates mis-writes.
    const insertManyTransaction = db.transaction((readings) => {
        for (const reading of readings) {
            insert(reading);
        }
    });

    function insertMany(readings) {
        insertManyTransaction(readings);
    }

    function getByReference(station_reference) {
        return db.prepare(`
            SELECT * FROM reading WHERE station_reference = ?
        `).get(station_reference);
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