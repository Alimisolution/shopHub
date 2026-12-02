export const formatPrice = (price: number) => {
  const nairaPrice = price * 100;

  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(nairaPrice);
};