export function getPages(page, total) {
    if (total <= 7) {
        return Array.from({ length: total }, (_, index) => index + 1);
    }

    if (page <= 4) return [1, 2, 3, 4, 5, "right-gap", total];

    if (page >= total - 3) {
        return [
            1,
            "left-gap",
            total - 4,
            total - 3,
            total - 2,
            total - 1,
            total,
        ];
    }

    return [1, "left-gap", page - 1, page, page + 1, "right-gap", total];
}
