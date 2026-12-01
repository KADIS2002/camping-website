import {CURRENCY_SYMBOL,type Product,products} from '@/lib/products';

export const SALE_ACTIVE = true;
export const SALE_DISCOUNT = 0.10;
export const SALE_PRODUCT_IDS = [
  'adventure-camping-tent',
  'portable-gas-camping-stove',
  'emergency-thermal-blanket',
  'inflatable-sleeping-mat',
] as const;

const saleProductIdSet = new Set<string>(SALE_PRODUCT_IDS);

export function getPricing(product:Pick<Product,'id'|'price'>){
  const onSale=SALE_ACTIVE&&saleProductIdSet.has(product.id);
  return {
    originalPrice:product.price,
    finalPrice:onSale?Math.round(product.price*(1-SALE_DISCOUNT)):product.price,
    onSale,
    discountPercent:onSale?Math.round(SALE_DISCOUNT*100):0,
  };
}

export function formatPrice(value:number){
  return `${CURRENCY_SYMBOL}${value.toLocaleString('en-IN',{maximumFractionDigits:2})}`;
}

export const saleProducts=SALE_PRODUCT_IDS
  .map(id=>products.find(product=>product.id===id))
  .filter((product):product is (typeof products)[number]=>Boolean(product));
