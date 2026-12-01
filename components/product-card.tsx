'use client';
import Link from 'next/link';
import type {SyntheticEvent} from 'react';
import type {Product} from '@/lib/products';
import {formatPrice,getPricing} from '@/lib/pricing';
import {useCart} from '@/components/cart';
import {useToast} from '@/components/toast';

export function handleProductImageError(event:SyntheticEvent<HTMLImageElement>){
  const img=event.currentTarget;
  console.warn(img.src);
  img.onerror=null;
  img.src='/images/products/placeholder.svg';
}

export function ProductCard({product}:{product:Product}){
  const {add,wishlist,toggleWishlist}=useCart();
  const {showToast}=useToast();
  const saved=wishlist.includes(product.id);
  const pricing=getPricing(product);
  return <article className="product-card">
    <div className="product-photo">
      <Link href={`/product/${product.id}`} className="product-image-link">
        <img src={product.image} alt={product.name} loading="lazy" onError={handleProductImageError}/>
      </Link>
      {pricing.onSale&&<span className="sale-product-badge">-{pricing.discountPercent}%</span>}
      <button type="button" className={`card-wishlist ${saved?'is-saved':''}`} aria-label={saved?`Remove ${product.name} from wishlist`:`Add ${product.name} to wishlist`} aria-pressed={saved} onClick={()=>{toggleWishlist(product.id);showToast(saved?'Removed from wishlist':'Added to wishlist',product)}}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg>
      </button>
    </div>
    <div className="product-info">
      <div className="product-meta">{product.category}</div>
      <Link href={`/product/${product.id}`}><h3>{product.name}</h3></Link>
      <p>{product.description}</p>
      <div className={`product-bottom ${pricing.onSale?'sale-prices':''}`}>{pricing.onSale&&<s>{formatPrice(pricing.originalPrice)}</s>}<strong className={`price ${pricing.onSale?'sale-final-price':''}`}>{formatPrice(pricing.finalPrice)}</strong></div>
      <button type="button" className="button product-add" aria-label={`Add ${product.name} to cart`} onClick={()=>{add(product,1);showToast('Added 1 item to cart',product)}}>Add to cart <span className="material-symbols-outlined">add_shopping_cart</span></button>
    </div>
  </article>;
}
