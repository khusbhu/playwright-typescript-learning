export function calculateCartTotal(
    price: number,
    quantity: number
): number {
    return Number((price * quantity).toFixed(2));
}

export function calculatePassPercentage(
    passed: number,
    total: number
): number {
    return total === 0
        ? 0
        : Number(((passed / total) * 100).toFixed(2));
}