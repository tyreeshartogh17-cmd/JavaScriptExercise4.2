class EmptyInputError extends Error {
    constructor(message) {
        super(message);
        this.name = "EmptyInputError";
    }
}

function checkTextInput(input) {
    if (typeof input !== "string" || input.trim() === "") {
        throw new EmptyInputError("Please enter non-empty text.");
    }
    return input.trim();
}

function applyDiscount(price, discount) {
    if (typeof price !== "number" || typeof discount !== "number") {
        throw new TypeError("Price and discount must be numbers.");
    }
    if (discount < 0 || discount > 100) {
        throw new RangeError("Discount must be between 0 and 100.");
    }
    return price - (price * discount) / 100;
}

function formatName(name) {
    const clean = checkTextInput(name).toLowerCase();
    return clean.charAt(0).toUpperCase() + clean.slice(1);
}

function makeTag(text) {
    const clean = checkTextInput(text).toLowerCase();
    return "#" + clean.replace(/\s+/g, "_");
}

console.log(formatName("  mAYA "));
console.log(makeTag(" code error "));

function removeDuplicates(items) {
    if (!Array.isArray(items)) {
        throw new TypeError("Input must be an array.");
    }
    return [...new Set(items)];
}

function sumList(numbers) {
    if (!Array.isArray(numbers)) {
        throw new TypeError("Input must be an array.");
    }
    return numbers.reduce((total, n) => total + n, 0);
}

console.log(removeDuplicates(["js", "js", "html"]));
console.log(sumList([5, 10, 15]));