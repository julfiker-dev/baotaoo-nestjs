import slugify from 'slugify';
export function generateSlug(name, id) {
    const slug = slugify(name, {
        lower: true,
        strict: true,
        trim: true,
    });
    return `${slug}-${id}`;
}
export function discountPrice(sellingPrice, offer) {
    if (offer) {
        const discount = (Number(sellingPrice) * Number(offer)) / 100;
        const value = sellingPrice - discount;
        return `${Math.floor(value)}`;
    }
    else {
        return null;
    }
}
//# sourceMappingURL=slug.util.js.map