/**
 * Checks whether a value is a positive whole number.
 *
 * @param {*} value - Value to validate.
 * @returns {boolean} True for integers greater than zero.
 */
export function validateInput(value) {
    if (Number.isInteger(value) == false || value < 1) {
        return false;
    }

    return true;
}