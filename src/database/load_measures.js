
const { createMeasureRepository } = require("./repositories/measure");
const { cleanString } = require("./utils/string_cleaner");

function loadMeasures(db, measureData, validStations) {
    const measureRepo = createMeasureRepository(db);

    const measures = prepareMeasureData(measureData, validStations);

    measureRepo.insertMany(measures);
    console.log(`Inserted ${measures.length} measures into the database.`);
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

module.exports = { loadMeasures };