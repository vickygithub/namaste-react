// Each filter has a label (chip text) and a filterFn (takes a list, returns the filtered list)
export const filters = [
    { label: "All", filterFn: (list) => list },
    { label: "Top Rated", filterFn: (list) => list.filter((res) => res.rating > 4.3) },
    {
        label: "Fast Delivery",
        // deliveryTime is a string like "25–30", so compare the upper limit
        filterFn: (list) => list.filter((res) => parseInt(res.deliveryTime.split("–")[1]) <= 25),
    },
    { label: "Pure Veg", filterFn: (list) => list.filter((res) => res.isVeg) },
    { label: "Offers", filterFn: (list) => list.filter((res) => res.offer.includes("% OFF")) },
];

// Matches the search text against the restaurant name and its cuisines
export const searchRestaurants = (list, text) => {
    const query = text.trim().toLowerCase();
    if (!query) return list;

    return list.filter(
        (res) =>
            res.name.toLowerCase().includes(query) ||
            res.cuisines.some((cuisine) => cuisine.toLowerCase().includes(query))
    );
};
