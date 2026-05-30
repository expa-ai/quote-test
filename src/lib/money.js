// All monetary values in this service are stored internally in MINOR UNITS (cents)
// to avoid floating-point rounding errors. Convert at the API boundary only.

function toMinorUnits(major) {
  return Math.round(Number(major) * 100);
}

function toMajorUnits(minor) {
  return Number(minor) / 100;
}

module.exports = { toMinorUnits, toMajorUnits };
