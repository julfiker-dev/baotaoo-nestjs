import { Transform, plainToInstance, type ClassConstructor } from 'class-transformer';

/**
 * multipart/form-data sends every field as a string.
 * These decorators turn them back into real values before validation.
 *
 * They read the raw field (`obj[key]`): with `enableImplicitConversion`,
 * `value` is already converted by type (e.g. 'false' → true, '' → 0).
 */

/**
 * '[1,3]' → [1, 3] · '1,3' → [1, 3]
 * With a class: '[{"label":"L"}]' → [VariationValueDto { label: 'L' }] (so nested validation runs)
 */
export const ParseJson = (cls?: ClassConstructor<object>) =>
  Transform(({ obj, key }) => {
    let value = obj[key];

    if (typeof value === 'string') {
      const text = value.trim();
      if (!text) return undefined;
      try {
        value = JSON.parse(text);
      } catch {
        // "1,3" → [1, 3] (anything else stays as is and fails validation)
        if (/^[\d,\s]+$/.test(text)) {
          value = text.split(',').filter(Boolean).map(Number);
        }
      }
    }

    return cls && typeof value === 'object' && value !== null
      ? plainToInstance(cls, value, { enableImplicitConversion: true })
      : value;
  });

/** 'true' / '1' → true · 'false' / '0' → false */
export const ParseBoolean = () =>
  Transform(({ obj, key }) => {
    const value = obj[key];
    if (value === 'true' || value === '1') return true;
    if (value === 'false' || value === '0') return false;
    return value;
  });

/**
 * Nullable number ('number | null' is reflected as Object, so implicit conversion skips it):
 * '' → null (clears the offer price / brand) · '25' → 25
 */
export const ParseNullableNumber = () =>
  Transform(({ obj, key }) => {
    const value = obj[key];
    if (value === '' || value === 'null' || value === null) return null;
    return typeof value === 'string' ? Number(value) : value;
  });
