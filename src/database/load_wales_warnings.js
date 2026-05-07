const { createWarningRepository } = require("./repositories/warning");
const { createAreaRepository } = require("./repositories/area");
const { cleanString } = require("./utils/string_cleaner");

function loadWalesFloodWarnings(db, warningData) {
    const warningRepo = createWarningRepository(db);
    const areaRepo = createAreaRepository(db);

    const { areas, warnings } = prepareWarningData(warningData);

    areaRepo.insertMany(areas);
    warningRepo.insertMany(warnings);
    console.log(`Inserted ${areas.length} areas into the database.`);
    console.log(`Inserted ${warnings.length} warning(s) into the database.`);
}

function prepareWarningData(warningData) {
    const areas = [];
    const warnings = [];
    const errors = [];

    for (let i = 0; i < warningData.length; i++) {
        const item = warningData[i];
        try {
            const areaId = cleanString(item.properties["FWACODE"]);
            const areaName = cleanString(item.properties["AREA"]);
            const longitude = parseFloat(item.geometry["coordinates"][0]);
            const latitude = parseFloat(item.geometry["coordinates"][1]);
            const severity = cleanString(item.properties["SEVERITYVALUE"]);

            areas.push({
                fwd_code: areaId,
                area_name: areaName,
                longitude: longitude,
                latitude: latitude
            });

            warnings.push({
                flood_area_id: areaId,
                severity: severity
            });
        } catch (error) {
            errors.push({ item, error: error.message });
        }
    }

    if (errors.length > 0) {
        console.warn(`Warning: ${errors.length} entries were skipped due to errors.`);
        // print an error: message list
        errors.forEach((err, index) => {
            console.warn(`Error ${index + 1}: ${err.error} - Data: ${JSON.stringify(err.item)}`);
        });
    }

    return { areas, warnings };
}

module.exports = { loadWalesFloodWarnings };