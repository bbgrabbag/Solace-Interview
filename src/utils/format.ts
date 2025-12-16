export interface FormatOptions {
    digits?: number;
}

export type Formats = "text" | "number" | "phone";

export const formatNumber = (value: number, options?: FormatOptions) => {
    return new Intl.NumberFormat("en-US", {
        style: "decimal",
        maximumFractionDigits: options?.digits ?? 0,
    }).format(value);
};

export const formatPhoneNumber = (value: number) => {
    const str = value.toString().padStart(10, "0");
    const area = str.slice(0, 3);
    const mid = str.slice(3, 6);
    const last = str.slice(6, 10);
    return `(${area}) ${mid}-${last}`;
};

export const format = <V,>(format: Formats, value: V, options?: FormatOptions) => {
    switch (format) {
        case "number":
            return formatNumber(value as number, options);
        case "phone":
            return formatPhoneNumber(value as number);
        case "text":
        default:
            return String(value)
    }
};