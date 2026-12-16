import { Transform, plainToInstance } from 'class-transformer';
export const ParseJson = (cls) => Transform(({ obj, key }) => {
    let value = obj[key];
    if (typeof value === 'string') {
        const text = value.trim();
        if (!text)
            return undefined;
        try {
            value = JSON.parse(text);
        }
        catch {
            if (/^[\d,\s]+$/.test(text)) {
                value = text.split(',').filter(Boolean).map(Number);
            }
        }
    }
    return cls && typeof value === 'object' && value !== null
        ? plainToInstance(cls, value, { enableImplicitConversion: true })
        : value;
});
export const ParseBoolean = () => Transform(({ obj, key }) => {
    const value = obj[key];
    if (value === 'true' || value === '1')
        return true;
    if (value === 'false' || value === '0')
        return false;
    return value;
});
export const ParseNullableNumber = () => Transform(({ obj, key }) => {
    const value = obj[key];
    if (value === '' || value === 'null' || value === null)
        return null;
    return typeof value === 'string' ? Number(value) : value;
});
//# sourceMappingURL=form-data.util.js.map