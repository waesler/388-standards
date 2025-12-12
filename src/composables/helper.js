export function makeUrlSafe(input) {
    const umlautMap = {
        ä: "ae",
        ö: "oe",
        ü: "ue",
        ß: "ss",
        Ä: "Ae",
        Ö: "Oe",
        Ü: "Ue",
    };

    return input
        .toLowerCase() // Convert to lowercase
        .replace(/[äöüßÄÖÜ]/g, (match) => umlautMap[match]) // Replace umlauts
        .replace(/[^a-z0-9\s-]/g, "") // Remove non-alphanumeric characters except spaces and hyphens
        .trim() // Remove leading and trailing spaces
        .replace(/\s+/g, "-"); // Replace spaces with hyphens
}
