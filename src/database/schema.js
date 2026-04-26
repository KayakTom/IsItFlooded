// this module is in charge of creating/updating the schema if it does not exist.

function createSchema(db) {
    db.exec(`

        CREATE TABLE IF NOT EXISTS station (
            station_reference TEXT PRIMARY KEY,
            label TEXT,
            river_name TEXT,
            latitude REAL NOT NULL,
            longitude REAL NOT NULL
        );

        CREATE TABLE IF NOT EXISTS measure (
            station_reference TEXT NOT NULL,
            parameter TEXT NOT NULL,
            unit_name TEXT,
            latest_reading REAL,                       -- from latest reading for this measure, updated when new readings are inserted
            last_updated_timestamp TEXT,                -- 
            UNIQUE(station_reference, parameter),
            FOREIGN KEY(station_reference)
                REFERENCES station(station_reference)
                ON DELETE CASCADE
        );
    `);
}

module.exports = { createSchema };