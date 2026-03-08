// this module is in charge of creating the schema. It should probably only be run once.

function createSchema(db) {
    db.exec(`PRAGMA foreign_keys = ON;`);

    db.exec(`
        CREATE TABLE IF NOT EXISTS station (
            reference TEXT PRIMARY KEY,
            label TEXT,
            river_name TEXT,
            latitude REAL NOT NULL,
            longitude REAL NOT NULL
        );
    `);

    db.exec(`
        CREATE TABLE IF NOT EXISTS reading (
            station_reference TEXT NOT NULL,
            timestamp TEXT NOT NULL,
            value REAL NOT NULL,
            PRIMARY KEY(station_reference, timestamp),
            FOREIGN KEY(station_reference)
                REFERENCES station(reference)
                ON DELETE CASCADE
        );
    `);
}

module.exports = { createSchema };