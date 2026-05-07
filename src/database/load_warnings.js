const { createWarningRepository } = require("./repositories/warning");
const { cleanString } = require("./utils/string_cleaner");

function loadWarnings(db, warningData, validAreas) {
    const warningRepo = createWarningRepository(db);

    const warnings = prepareWarningData(warningData, validAreas);

    warningRepo.insertMany(warnings);
    console.log(`Inserted ${warnings.length} warning(s) into the database.`);
}

function prepareWarningData(warningData, validAreas) {
    const warnings = [];
    const errors = [];

    for (const item of warningData.items) {
        try {
            const floodAreaId = cleanString(item.floodAreaID);

            if (!validAreas.has(floodAreaId)) continue;

            warnings.push({
                flood_area_id: floodAreaId,
                severity: parseInt(item.severityLevel)
            });
        } catch (error) {
            errors.push({ item, error: error.message });
        }
    }

    if (errors.length > 0) {
        console.warn(`Warning: ${errors.length} warning entries were skipped due to errors.`);
        // print an error: message list
        errors.forEach((err, index) => {
            console.warn(`Error ${index + 1}: ${err.error} - Data: ${JSON.stringify(err.item)}`);
        });
    }

    return warnings;
}

module.exports = { loadWarnings };