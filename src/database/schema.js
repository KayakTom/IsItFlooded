// this module is in charge of creating/updating the schema if it does not exist.

// Extract all data from warnings&area
// number of datapoints
// each warning into a variable with named attributes


function createSchema(db) {
    db.exec(`
        BEGIN IMMIDIATE;
        CREATE TABLE IF NOT EXISTS station (
            station_reference TEXT PRIMARY KEY,
            label TEXT,
            river_name TEXT,
            latitude REAL NOT NULL,
            longitude REAL NOT NULL
        );
        COMMIT;
    `);

    db.exec(`
        BEGIN IMMIDIATE;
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
        COMMIT;
    `);

    db.exec(`
        BEGIN IMMIDIATE;
        CREATE TABLE IF NOT EXISTS area (
            fwd_code TEXT PRIMARY KEY,
            latitude REAL NOT NULL,
            longitude REAL NOT NULL
        );
        COMMIT;
    `);

    db.exec(`
        BEGIN IMMIDIATE;
        CREATE TABLE IF NOT EXISTS warnings (
            id INTEGER AUTOINCREMENT PRIMARY KEY,
            flood_area_id TEXT,
            latitude REAL NOT NULL,
            longitude REAL NOT NULL,
            severity INT NOT NULL,
            FOREIGN KEY (flood_area_id)
                REFERENCES area(fwd_code)
                ON DELETE CASCADE
        );
        COMMIT;
    `);
}

module.exports = { createSchema };