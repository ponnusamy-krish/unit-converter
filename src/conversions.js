// Conversion engine for various mathematical units

export const conversionCategories = {
    length: {
        name: 'Length',
        icon: '📏',
        units: {
            meter: { name: 'Meter', symbol: 'm', toBase: 1 },
            kilometer: { name: 'Kilometer', symbol: 'km', toBase: 1000 },
            centimeter: { name: 'Centimeter', symbol: 'cm', toBase: 0.01 },
            millimeter: { name: 'Millimeter', symbol: 'mm', toBase: 0.001 },
            mile: { name: 'Mile', symbol: 'mi', toBase: 1609.344 },
            yard: { name: 'Yard', symbol: 'yd', toBase: 0.9144 },
            foot: { name: 'Foot', symbol: 'ft', toBase: 0.3048 },
            inch: { name: 'Inch', symbol: 'in', toBase: 0.0254 },
        }
    },
    weight: {
        name: 'Weight',
        icon: '⚖️',
        units: {
            kilogram: { name: 'Kilogram', symbol: 'kg', toBase: 1 },
            gram: { name: 'Gram', symbol: 'g', toBase: 0.001 },
            milligram: { name: 'Milligram', symbol: 'mg', toBase: 0.000001 },
            pound: { name: 'Pound', symbol: 'lb', toBase: 0.453592 },
            ounce: { name: 'Ounce', symbol: 'oz', toBase: 0.0283495 },
            ton: { name: 'Metric Ton', symbol: 't', toBase: 1000 },
        }
    },
    temperature: {
        name: 'Temperature',
        icon: '🌡️',
        units: {
            celsius: { name: 'Celsius', symbol: '°C' },
            fahrenheit: { name: 'Fahrenheit', symbol: '°F' },
            kelvin: { name: 'Kelvin', symbol: 'K' },
        },
        // Temperature conversions are special cases
        convert: (value, from, to) => {
            if (from === to) return value;

            // Convert to Celsius first
            let celsius;
            if (from === 'celsius') celsius = value;
            else if (from === 'fahrenheit') celsius = (value - 32) * 5 / 9;
            else if (from === 'kelvin') celsius = value - 273.15;

            // Convert from Celsius to target
            if (to === 'celsius') return celsius;
            else if (to === 'fahrenheit') return celsius * 9 / 5 + 32;
            else if (to === 'kelvin') return celsius + 273.15;
        }
    },
    volume: {
        name: 'Volume',
        icon: '🧪',
        units: {
            liter: { name: 'Liter', symbol: 'L', toBase: 1 },
            milliliter: { name: 'Milliliter', symbol: 'mL', toBase: 0.001 },
            gallon: { name: 'Gallon (US)', symbol: 'gal', toBase: 3.78541 },
            quart: { name: 'Quart', symbol: 'qt', toBase: 0.946353 },
            pint: { name: 'Pint', symbol: 'pt', toBase: 0.473176 },
            cup: { name: 'Cup', symbol: 'cup', toBase: 0.236588 },
            fluidOunce: { name: 'Fluid Ounce', symbol: 'fl oz', toBase: 0.0295735 },
        }
    },
    area: {
        name: 'Area',
        icon: '📐',
        units: {
            squareMeter: { name: 'Square Meter', symbol: 'm²', toBase: 1 },
            squareKilometer: { name: 'Square Kilometer', symbol: 'km²', toBase: 1000000 },
            hectare: { name: 'Hectare', symbol: 'ha', toBase: 10000 },
            acre: { name: 'Acre', symbol: 'ac', toBase: 4046.86 },
            squareFoot: { name: 'Square Foot', symbol: 'ft²', toBase: 0.092903 },
            squareYard: { name: 'Square Yard', symbol: 'yd²', toBase: 0.836127 },
        }
    },
    speed: {
        name: 'Speed',
        icon: '🚀',
        units: {
            meterPerSecond: { name: 'Meter/Second', symbol: 'm/s', toBase: 1 },
            kilometerPerHour: { name: 'Kilometer/Hour', symbol: 'km/h', toBase: 0.277778 },
            milePerHour: { name: 'Mile/Hour', symbol: 'mph', toBase: 0.44704 },
            knot: { name: 'Knot', symbol: 'kn', toBase: 0.514444 },
            footPerSecond: { name: 'Foot/Second', symbol: 'ft/s', toBase: 0.3048 },
        }
    },
    time: {
        name: 'Time',
        icon: '⏱️',
        units: {
            second: { name: 'Second', symbol: 's', toBase: 1 },
            minute: { name: 'Minute', symbol: 'min', toBase: 60 },
            hour: { name: 'Hour', symbol: 'hr', toBase: 3600 },
            day: { name: 'Day', symbol: 'd', toBase: 86400 },
            week: { name: 'Week', symbol: 'wk', toBase: 604800 },
            month: { name: 'Month (30 days)', symbol: 'mo', toBase: 2592000 },
            year: { name: 'Year (365 days)', symbol: 'yr', toBase: 31536000 },
        }
    },
};

/**
 * Convert a value from one unit to another within the same category
 * @param {number} value - The value to convert
 * @param {string} fromUnit - The unit to convert from
 * @param {string} toUnit - The unit to convert to
 * @param {string} category - The category of units
 * @returns {number} The converted value
 */
export function convert(value, fromUnit, toUnit, category) {
    // Input validation
    if (isNaN(value) || value === '' || value === null || value === undefined) return '';

    // Prevent extremely large numbers that could cause issues
    const numValue = parseFloat(value);
    if (Math.abs(numValue) > 1e308) return 'Number too large';
    if (!isFinite(numValue)) return 'Invalid number';

    const categoryData = conversionCategories[category];
    if (!categoryData) return value;

    // If converting to the same unit, return the value
    if (fromUnit === toUnit) return numValue;

    // Special handling for temperature
    if (category === 'temperature') {
        const result = categoryData.convert(numValue, fromUnit, toUnit);
        return isFinite(result) ? result : 'Invalid conversion';
    }

    // Standard conversion via base unit
    const fromData = categoryData.units[fromUnit];
    const toData = categoryData.units[toUnit];

    if (!fromData || !toData) return value;

    // Convert to base unit, then to target unit
    const baseValue = numValue * fromData.toBase;
    const result = baseValue / toData.toBase;

    // Validate result
    if (!isFinite(result)) return 'Invalid result';

    // Round to avoid floating point errors
    return Math.round(result * 1000000000) / 1000000000;
}

/**
 * Format a number for display
 * @param {number} value - The value to format
 * @returns {string} Formatted value
 */
export function formatNumber(value) {
    if (value === '' || isNaN(value)) return '';

    const num = parseFloat(value);

    // For very small or very large numbers, use scientific notation
    if (Math.abs(num) < 0.00001 && num !== 0) {
        return num.toExponential(6);
    }
    if (Math.abs(num) >= 1000000000) {
        return num.toExponential(6);
    }

    // Otherwise, format with appropriate decimal places
    if (Math.abs(num) >= 1000) {
        return num.toLocaleString('en-US', { maximumFractionDigits: 2 });
    }

    return num.toLocaleString('en-US', { maximumFractionDigits: 8 }).replace(/\.?0+$/, '');
}
