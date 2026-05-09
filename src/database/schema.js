// this module is in charge of creating/updating the schema if it does not exist.

// Extract all data from warnings&area
// number of datapoints
// each warning into a variable with named attributes

async function dropDatabases(db){
    await db.promise().query(`
       DROP TABLES IF EXISTS station, measure, area, warning  
    `);
}

async function createSchema(db) {
    await db.promise().query(`
        CREATE TABLE IF NOT EXISTS station (
            station_reference VARCHAR(255) PRIMARY KEY,
            label TEXT,
            river_name TEXT,
            latitude FLOAT NOT NULL,
            longitude FLOAT NOT NULL
        )
    `);

    await db.promise().query(`
        CREATE TABLE IF NOT EXISTS measure (
            station_reference VARCHAR(255) NOT NULL,
            parameter VARCHAR(255) NOT NULL,
            unit_name TEXT,
            latest_reading FLOAT,
            last_updated_timestamp TEXT,
            UNIQUE(station_reference, parameter),
            FOREIGN KEY(station_reference)
                REFERENCES station(station_reference)
                ON DELETE CASCADE
        )
    `);

    await db.promise().query(`
        CREATE TABLE IF NOT EXISTS area (
            fwd_code VARCHAR(255) PRIMARY KEY,
            area_name VARCHAR(255),
            latitude FLOAT NOT NULL,
            longitude FLOAT NOT NULL
        )
    `);

    await db.promise().query(`
        CREATE TABLE IF NOT EXISTS warning (
            flood_area_id VARCHAR(255) PRIMARY KEY,
            severity INT NOT NULL,
            FOREIGN KEY (flood_area_id)
                REFERENCES area(fwd_code)
                ON DELETE CASCADE
        )
    `);
}

module.exports = { createSchema, dropDatabases };