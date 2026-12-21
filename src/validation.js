export function validateUserInput(value) {
    if (Number.isInteger(value) == false || value < 1) {
        return false;
    }

    return true;
}