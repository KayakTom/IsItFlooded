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
        CREATE TABLE IF NOT EXISTS measure (
            measure_id TEXT PRIMARY KEY,
            station_reference TEXT NOT NULL,
            parameter TEXT,
            qualifier TEXT,
            unit_name TEXT,
            period INTEGER,
            FOREIGN KEY(station_reference)
                REFERENCES station(reference)
                ON DELETE CASCADE
        );
    `);

    db.exec(`
        CREATE TABLE IF NOT EXISTS reading (
            measure_id TEXT NOT NULL,
            date_time TEXT NOT NULL,
            value REAL NOT NULL,
            PRIMARY KEY(measure_id, date_time),
            FOREIGN KEY(measure_id)
                REFERENCES measure(measure_id)
                ON DELETE CASCADE
        );
    `);
}

module.exports = { createSchema };