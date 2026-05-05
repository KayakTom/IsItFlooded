
const { createStationRepository } = require('./repositories/station');
const { cleanString } = require('./utils/string_cleaner');

function loadStations(db, stationData) {
    const stationRepo = createStationRepository(db);

    const stations = prepareStationData(stationData);
    const validStations = new Set(stations.map(s => s.reference));

    stationRepo.insertMany(stations);
    console.log(`Inserted ${stations.length} stations into the database.`);

    return validStations;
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

module.exports = { loadStations };