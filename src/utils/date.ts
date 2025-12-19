type DateFormat = "date" | "datetime";

export const formatDate = (
    dateString: string,
    format: DateFormat = "date"
): string => {
    const date = new Date(dateString);

    return date.toLocaleDateString("uk-UA", {
        year: "numeric",
        month: "long",
        day: "numeric",
        ...(format === "datetime" && {
            hour: "2-digit",
            minute: "2-digit",
        }),
    });
};