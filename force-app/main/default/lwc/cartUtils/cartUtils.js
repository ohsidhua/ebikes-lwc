export function computeTotal(items) {
    return (items || []).reduce((sum, item) => {
        const unitPrice = Number(item?.price) || 0;
        const quantity = Number(item?.quantity ?? 1) || 1;
        return sum + unitPrice * quantity;
    }, 0);
}
