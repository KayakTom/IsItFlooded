// this module makes strings ready for database insertion.

function cleanString(value) {
    if (value == null) return null;
    if (Array.isArray(value)) return value.join(", ");
    return String(value);
}

module.exports = { cleanString };