// this repository module creates an interface with prepared statements that can talk with the database's station table. 
// makes it safer than copying raw SQL everywhere.

function createStationRepository(db) {

    const insert = db.prepare(`
        INSERT OR IGNORE INTO station
        (reference, label, river_name, latitude, longitude)
        VALUES (?, ?, ?, ?, ?);
    `);

    function insertStation(station) {
        insert.run(
            station.reference,
            station.label,
            station.river_name,
            station.latitude,
            station.longitude
        );
    }

    // sqlite likes transactions when inserting many, it is better for performance and eliminates mis-writes.
    const insertManyTransaction = db.transaction((stations) => {
        for (const station of stations) {
            insertStation(station);
        }
    });

    function insertMany(stations) {
        insertManyTransaction(stations);
    }

    function getByReference(reference) {
        return db.prepare(`
            SELECT * FROM station WHERE reference = ?
        `).get(reference);
    }

    function getAll() {
        return db.prepare(`
            SELECT * FROM station
        `).all();
    }

    return {
        insertStation,
        insertMany,
        getByReference,
        getAll
    };
}

module.exports = { createStationRepository };