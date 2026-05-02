
function createWarningRepository(db) {

    async function insertMany(warnings) {
        if (warnings.length === 0) return;
        const values = warnings.map(w => [w.flood_area_id, w.severity]);
        await db.promise().query(`
            INSERT INTO warning (flood_area_id, severity)
            VALUES ?
            ON DUPLICATE KEY UPDATE
                severity = VALUES(severity)
        `, [values]);
    }

    async function getAll() {
        const [rows] = await db.promise().query(`SELECT * FROM warning`);
        return rows;
    }

    return {
        insertMany,
        getAll
    };
}

module.exports = { createWarningRepository };