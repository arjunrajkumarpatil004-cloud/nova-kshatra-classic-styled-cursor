export const FREE_SHIPPING_THRESHOLD = 2999;
export const SHIPPING_FEE = 149;
export const MAX_QTY = 10;

export const formatPrice = (value) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);

export const discountPercent = (product) =>
  product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;
