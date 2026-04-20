// this module is in charge of creating/updating the schema if it does not exist.

function createSchema(db) {
    db.exec(`PRAGMA foreign_keys = ON;`);

    db.exec(`
        CREATE TABLE IF NOT EXISTS station (
            station_reference TEXT PRIMARY KEY,
            label TEXT,
            river_name TEXT,
            latitude REAL NOT NULL,
            longitude REAL NOT NULL
        );
    `);

    db.exec(`
        CREATE TABLE IF NOT EXISTS reading (
            station_reference TEXT NOT NULL,
            date_time TEXT NOT NULL,
            value REAL NOT NULL,
            PRIMARY KEY(station_reference, date_time),
            FOREIGN KEY(station_reference)
                REFERENCES station(station_reference)
                ON DELETE CASCADE
        );
    `);

    db.exec(`
        CREATE TABLE IF NOT EXISTS sync_state (
            key TEXT PRIMARY KEY,
            value TEXT
        );
    `);
}

module.exports = { createSchema };