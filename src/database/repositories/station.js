// this repository module creates an interface with prepared statements that can talk with the database's station table. 
// makes it safer than copying raw SQL everywhere.

function createStationRepository(db) {

    const insertStatement = db.prepare(`
        INSERT OR IGNORE INTO station
        (station_reference, label, river_name, latitude, longitude)
        VALUES (?, ?, ?, ?, ?);
    `);

    function insert(station) {
        insertStatement.run(
            station.reference,
            station.label,
            station.river_name,
            station.latitude,
            station.longitude
        );
    }

    // sqlite likes prepared transactions when inserting many
    // it is better for performance and eliminates mis-writes.
    const insertManyTransaction = db.transaction((stations) => {
        for (const station of stations) {
            insert(station);
        }
    });

    function insertMany(stations) {
        insertManyTransaction(stations);
    }

    function getByReference(reference) {
        return db.prepare(`
            SELECT * FROM station WHERE station_reference = ?
        `).get(reference);
    }

    function getAll() {
        return db.prepare(`
            SELECT * FROM station
        `).all();
    }

    return {
        insert,
        insertMany,
        getByReference,
        getAll
    };
}

module.exports = { createStationRepository };