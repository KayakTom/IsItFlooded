'use strict';

// create a new db and confine it to memory for now: it wont exist after the program stops running. We can write to a file later. 

// it wont be on by default otherwise (Only needs to be run on initial database setup):
function defaultRunning(){
    db.exec(`PRAGMA foreign_keys = ON;`);

    db.exec(`
        CREATE TABLE station (
        reference TEXT PRIMARY KEY,
        label TEXT,
        river_name TEXT,
        latitude REAL NOT NULL,
        longitude REAL NOT NULL
        );
    `);

    db.exec(`
        CREATE TABLE reading (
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

// clean input strings received from api
function cleanString(value) {
    if (value == null) return null;
    if (Array.isArray(value)) return value.join(", ");
    return String(value);
};

function insertStations(db, stationData) {
    console.log("WORKING")
    const stations = stationData.items
    const insert = db.prepare(`
        INSERT OR IGNORE INTO station
        (reference, label, river_name, latitude, longitude)
        VALUES (?, ?, ?, ?, ?);
    `);

    stations.forEach(station => {
        if (!station.stationReference || !station.lat || !station.long) {
            return; // skip invalid station
        };
        
        insert.run(
            cleanString(station.stationReference),
            cleanString(station.label),
            cleanString(station.riverName),
            station.lat ? parseFloat(station.lat) : null,
            station.long ? parseFloat(station.long) : null
        );
    });
}

export async function main(db, api) {

    await api.stationData()
    .then(function(data) {
        insertStations(db, data);
    });

    console.log(`Loading station data into DB. Please wait...`)
    

    const testQuery = db.prepare(`
    SELECT * FROM station ORDER BY river_name DESC LIMIT 5;
    `);

    console.log(testQuery.all());
}

// main().catch(console.error);