/**
 * Safely parse a JSON string from storage, returning fallback on null or invalid JSON.
 */
export function safeJsonParse(rawValue, fallback = null) {
    if (!rawValue) return fallback;
    try {
        return JSON.parse(rawValue);
    } catch {
        return fallback;
    }
}
