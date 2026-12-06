const MARATHI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];

/**
 * इंग्रजी अंकांचे मराठी (देवनागरी) अंकांमध्ये रूपांतर करते.
 */
export function toMarathiNumber(value, padLength = 2) {
  const str = String(value).padStart(padLength, '0');
  return str.replace(/\d/g, (digit) => MARATHI_DIGITS[Number(digit)]);
}
