'use strict';

const { createSchema }  = require('./database/schema');
const { loadStations }  = require('./database/load_stations');
const { loadMeasures }  = require('./database/load_measures');
const { loadAreas }     = require('./database/load_areas');
const { loadWarnings }  = require('./database/load_warnings');

const { createWarningRepository } = require('./database/repositories/warning');

async function main(db, api) {
    console.log("Initialising database...");
    createSchema(db);

    console.log("Loading station and measure data...");
    const stationData = await api.stationData();
    const validStations = loadStations(db, stationData);
    const measureData = await api.measureData();
    loadMeasures(db, measureData, validStations);

    console.log("Loading UK Area and Warning data...");
    const areaData = await api.floodAreaData();
    const validAreas = loadAreas(db, areaData);
    const warningData = await api.englandFloodWarningData();
    loadWarnings(db, warningData, validAreas);
    
    // example useage
    const warnRepo = createWarningRepository(db);
    const warnings = await warnRepo.getAll();
    console.log(warnings[1]);
}

module.exports = { main };