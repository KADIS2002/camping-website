'use client';
import Link from 'next/link';
import {useCart} from '@/components/cart';
import {useToast} from '@/components/toast';
import {handleProductImageError} from '@/components/product-card';
import {formatPrice,getPricing,saleProducts} from '@/lib/pricing';

export function BlackFridaySale(){
  const {add,wishlist,toggleWishlist}=useCart();
  const {showToast}=useToast();

  return <section className="section wrap sale-section" aria-labelledby="black-friday-title">
    <div className="sale-banner">
      <div>
        <span className="sale-eyebrow"><i aria-hidden="true"/> Black Friday Sale</span>
        <h2 id="black-friday-title">Black Friday, on the trail</h2>
        <p>10% off four field essentials. Limited time.</p>
      </div>
      <span className="sale-pill">10% Off</span>
    </div>
    <div className="product-grid sale-grid">
      {saleProducts.map(product=>{
        const saved=wishlist.includes(product.id);
        const pricing=getPricing(product);
        return <article className="product-card sale-product-card" key={product.id}>
          <div className="product-photo">
            <Link href={`/product/${product.id}`} className="product-image-link" aria-label={`View ${product.name}`}>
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
            <div className={`product-bottom ${pricing.onSale?'sale-prices':''}`}>{pricing.onSale&&<s>{formatPrice(pricing.originalPrice)}</s>}<strong className={pricing.onSale?'sale-final-price':''}>{formatPrice(pricing.finalPrice)}</strong></div>
            <button type="button" className="button product-add" aria-label={`Add ${product.name} to cart`} onClick={()=>{add(product,1);showToast('Added 1 item to cart',product)}}>Add to cart <span className="material-symbols-outlined">add_shopping_cart</span></button>
          </div>
        </article>;
      })}
    </div>
  </section>;
}
