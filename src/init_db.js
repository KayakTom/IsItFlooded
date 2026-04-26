'use strict';

const { createSchema } = require("./database/schema");
const { createStationRepository } = require("./database/repositories/station");
const { createMeasureRepository } = require("./database/repositories/measure");
const { cleanString } = require("./database/services/string_cleaner");

async function main(db, api) {
    console.log("~~ Initialising database... ~~");
    createSchema(db);

    const stationRepo = createStationRepository(db);
    const measureRepo = createMeasureRepository(db);

    let validStations = new Set();
    
    // store the stations
    console.log("Fetching station data from API...");
    const stationData = await api.stationData();
    const stations = prepareStationData(stationData);
    stationRepo.insertMany(stations);
    validStations = new Set(stations.map(s => s.reference));
    console.log(`Inserted ${stations.length} stations into the database.`);

    // get the possible measures available at each station, and update their latest readings
    console.log("Fetching measure data from API...");
    const measureData = await api.measureData();
    const measures = prepareMeasureData(measureData, validStations);
    measureRepo.insertMany(measures);
    console.log(`Inserted ${measures.length} measures into the database.`);
}

function prepareStationData(stationData) {
    const stations = [];
    const errors = [];

    for (const item of stationData.items) {
        try {
            const lat = parseFloat(item.lat);
            const long = parseFloat(item.long);
            
            if (isNaN(lat) || isNaN(long)) {
                throw new Error(`Invalid coordinates: lat=${item.lat}, long=${item.long}`);
            }

            stations.push({
                reference: cleanString(item.stationReference),
                label: cleanString(item.label),
                river_name: cleanString(item.riverName),
                latitude: lat,
                longitude: long
            });
        } catch (error) {
            errors.push({ item, error: error.message });
        }
    }

    if (errors.length > 0) {
        console.warn(`Warning: ${errors.length} station entries were skipped due to errors.`);
    }

    return stations;
}

function prepareMeasureData(measureData, validStations) {
    const measures = [];
    const errors = [];

    for (const item of measureData.items) {
        try {
            const stationReference = cleanString(item.stationReference);

            if (!validStations.has(stationReference)) continue;

            measures.push({
                station_reference: stationReference,
                parameter: cleanString(item.parameter),
                unit_name: cleanString(item.unitName),
                latest_reading: item.latestReading ? parseFloat(item.latestReading.value) : null,
                last_updated_timestamp: item.latestReading ? cleanString(item.latestReading.dateTime) : null
            });
        } catch (error) {
            errors.push({ item, error: error.message });
        }
    }

    if (errors.length > 0) {
        console.warn(`Warning: ${errors.length} measure entries were skipped due to errors.`);
    }

    return measures;
}

module.exports = { main };