'use client';
import {useState} from 'react';
import {useCart} from '@/components/cart';
import {money,type Product,products} from '@/lib/products';
import {handleProductImageError,ProductCard} from '@/components/product-card';
import {formatPrice,getPricing} from '@/lib/pricing';
import {WhatsAppOrderButton} from '@/components/whatsapp-order-button';

export function ProductDetail({product}:{product:Product}){
  const [color,setColor]=useState(product.colors[0]);
  const [qty,setQty]=useState(1);
  const [added,setAdded]=useState(false);
  const {add}=useCart();
  const pricing=getPricing(product);
  return <><section className="product-detail"><div><div className="detail-image"><img src={product.image} alt={product.name} onError={handleProductImageError}/><span className="badge">{product.tag}</span>{pricing.onSale&&<span className="sale-product-badge detail-sale-badge">-{pricing.discountPercent}%</span>}</div><div className="panel"><span className="eyebrow">A considered design</span><h2 className="serif" style={{fontSize:26}}>Made for confident miles.</h2><p>{product.description}</p></div></div><div className="detail-copy"><span className="eyebrow">Expedition certified · Series 04</span><h1 className="display">{product.name}</h1><p className="body-lead">★★★★★ &nbsp; {product.rating} <span style={{fontSize:12}}>({product.reviews} field reviews)</span></p><p className="detail-price">{pricing.onSale&&<s className="detail-original-price">{formatPrice(pricing.originalPrice)}</s>}<strong>{formatPrice(pricing.finalPrice)}</strong></p><div className="filter-title">Color · {color}</div><div className="swatches">{product.colors.map((c,i)=><button key={c} title={c} aria-label={c} onClick={()=>setColor(c)} className={`swatch ${color===c?'active':''}`} style={{background:['#172d24','#c5b99a','#d97736','#454b46'][i%4]}}/>)}</div><div className="purchase-row"><div className="qty"><button aria-label="Decrease quantity" onClick={()=>setQty(Math.max(1,qty-1))}>−</button><span>{qty}</span><button aria-label="Increase quantity" onClick={()=>setQty(Math.min(8,qty+1))}>+</button></div><button className="button" style={{flex:1}} onClick={()=>{add(product,qty,color);setAdded(true);setTimeout(()=>setAdded(false),2000)}}>{added?'Added to your kit':'Add to expedition kit'}</button></div><WhatsAppOrderButton product={product} quantity={qty} color={color} className="button rust wide"/><div className="perks">✦ Free global delivery over {money(150)}<br/>✦ Lifetime repair support<br/>✦ 30-day trail trial</div><details className="panel"><summary>Technical specifications</summary><p>Trail weight: {product.weight}<br/>Category: {product.category}<br/>Field rating: tested in demanding outdoor conditions.</p></details></div></section><section className="section soft"><div className="section-head"><div><span className="eyebrow">Compatible expedition systems</span><h2 className="h2">Often packed together</h2></div></div><div className="product-grid">{products.filter(p=>p.id!==product.id).slice(0,4).map(p=><ProductCard key={p.id} product={p}/>)}</div></section></>;
}
