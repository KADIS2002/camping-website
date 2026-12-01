'use client';
import Link from 'next/link';import {usePathname} from 'next/navigation';import {useCart} from '@/components/cart';
import {useEffect,useMemo,useRef,useState,type FormEvent,type KeyboardEvent} from 'react';
import {products} from '@/lib/products';
import {formatPrice,getPricing} from '@/lib/pricing';
import {handleProductImageError} from '@/components/product-card';
import {BrandLogo} from '@/components/brand-logo';
import {BRAND_NAME} from '@/lib/brand';

export function SiteHeader(){
  const {count,wishlistCount,ready}=useCart();
  const pathname=usePathname();
  const searchAreaRef=useRef<HTMLDivElement>(null);
  const searchInputRef=useRef<HTMLInputElement>(null);
  const [searchOpen,setSearchOpen]=useState(false);
  const [query,setQuery]=useState('');
  const [activeSuggestion,setActiveSuggestion]=useState(-1);
  const normalizedQuery=query.trim().toLowerCase().replace(/\s+/g,' ');
  const suggestions=useMemo(()=>normalizedQuery?products.filter(product=>`${product.name} ${product.category}`.toLowerCase().replace(/\s+/g,' ').includes(normalizedQuery)).slice(0,6):[],[normalizedQuery]);

  useEffect(()=>{
    if(!searchOpen)return;
    searchInputRef.current?.focus();
    const closeOnOutsideClick=(event:PointerEvent)=>{if(!searchAreaRef.current?.contains(event.target as Node))setSearchOpen(false)};
    const closeOnEscape=(event:globalThis.KeyboardEvent)=>{if(event.key==='Escape')setSearchOpen(false)};
    document.addEventListener('pointerdown',closeOnOutsideClick);
    document.addEventListener('keydown',closeOnEscape);
    return()=>{document.removeEventListener('pointerdown',closeOnOutsideClick);document.removeEventListener('keydown',closeOnEscape)};
  },[searchOpen]);

  const submitSearch=(event?:FormEvent)=>{
    event?.preventDefault();
    const term=query.trim().replace(/\s+/g,' ');
    if(term){
      const url=new URL('/shop',window.location.origin);
      url.searchParams.set('search',term);
      if(pathname==='/shop'){
        const currentCategory=new URLSearchParams(window.location.search).get('category');
        if(currentCategory)url.searchParams.set('category',currentCategory);
      }
      window.location.assign(`${url.pathname}${url.search}`);
    }
  };
  const openProduct=(id:string)=>window.location.assign(`/product/${id}`);
  const moveSuggestion=(direction:number)=>{
    if(!suggestions.length)return;
    setActiveSuggestion(current=>current<0?(direction>0?0:suggestions.length-1):(current+direction+suggestions.length)%suggestions.length);
  };
  const handleSearchKeyDown=(event:KeyboardEvent<HTMLInputElement>)=>{
    if(event.key==='ArrowDown'){event.preventDefault();moveSuggestion(1)}
    else if(event.key==='ArrowUp'){event.preventDefault();moveSuggestion(-1)}
    else if(event.key==='Enter'&&activeSuggestion>=0&&suggestions[activeSuggestion]){event.preventDefault();openProduct(suggestions[activeSuggestion].id)}
    else if(event.key==='Escape')setSearchOpen(false);
  };

  return <header className="topbar"><div className="wrap navrow"><Link href="/" className="brand"><BrandLogo/><span>{BRAND_NAME}</span></Link><nav className="navlinks"><Link href="/" aria-current={pathname==='/'?'page':undefined}>Home</Link><Link href="/shop" className={pathname==='/shop'?'active':''} aria-current={pathname==='/shop'?'page':undefined}>Shop</Link><a href="/#journal">About</a><Link href="/contact">Contact</Link></nav><div className="navtools"><div className="header-search-area" ref={searchAreaRef}><button className="nav-action" type="button" aria-label="Search" aria-expanded={searchOpen} aria-controls="header-search-panel" onClick={()=>setSearchOpen(open=>!open)}><span className="material-symbols-outlined">search</span></button>{searchOpen&&<div className="header-search-panel" id="header-search-panel"><form className="header-search-form" role="search" onSubmit={submitSearch}><span className="material-symbols-outlined" aria-hidden="true">search</span><input ref={searchInputRef} aria-label="Search products" aria-autocomplete="list" aria-controls="header-search-suggestions" aria-activedescendant={activeSuggestion>=0&&suggestions[activeSuggestion]?`search-suggestion-${suggestions[activeSuggestion].id}`:undefined} placeholder="Search products or collections…" value={query} onChange={event=>{setQuery(event.target.value);setActiveSuggestion(-1)}} onKeyDown={handleSearchKeyDown}/><button className="search-close" type="button" aria-label="Close search" onClick={()=>setSearchOpen(false)}><span className="material-symbols-outlined">close</span></button></form>{normalizedQuery&&<div className="search-suggestions" id="header-search-suggestions" role="listbox" aria-label="Product suggestions">{suggestions.length?suggestions.map((product,index)=><button key={product.id} id={`search-suggestion-${product.id}`} type="button" role="option" aria-selected={index===activeSuggestion} className={`search-suggestion ${index===activeSuggestion?'active':''}`} onMouseEnter={()=>setActiveSuggestion(index)} onClick={()=>openProduct(product.id)}><img src={product.image} alt="" onError={handleProductImageError}/><span className="search-suggestion-copy"><span>{product.name}</span><small>{product.category}</small></span><span className="search-suggestion-price">{getPricing(product).onSale&&<s className="search-original-price">{formatPrice(getPricing(product).originalPrice)} </s>}{formatPrice(getPricing(product).finalPrice)}</span></button>):<p className="search-no-results">No products found</p>}</div>}</div>}</div><Link href="/wishlist" className="nav-action header-action-link" aria-label={`Wishlist, ${wishlistCount} ${wishlistCount===1?'item':'items'}`}><svg className="header-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg>{ready&&wishlistCount>0&&<span className="count wishlist-count">{wishlistCount>99?'99+':wishlistCount}</span>}</Link><Link href="/cart" className="nav-action header-action-link" aria-label={`Cart, ${count} ${count===1?'item':'items'}`}><span className="material-symbols-outlined">shopping_bag</span>{ready&&count>0&&<span className="count cart-count">{count>99?'99+':count}</span>}</Link><button className="nav-action mobile-menu" aria-label="Menu" onClick={()=>location.assign('/shop')}><span className="material-symbols-outlined">menu</span></button></div></div></header>;
}
export function SiteFooter(){return <footer className="footer"><div className="wrap"><div className="footer-grid"><div><Link href="/" className="brand"><BrandLogo/>{BRAND_NAME}</Link><p>Architectural outdoor equipment crafted for technical serenity and alpine endurance. Made for the long way out.</p><a href="https://instagram.com/kdjah.vision" target="_blank" rel="noreferrer">Northwood Expedition on Instagram ↗</a></div><div><h4>Collections</h4><div className="footer-links"><Link href="/shop">Alpine shelters</Link><Link href="/shop">Sleep systems</Link><Link href="/shop">Camp kitchen</Link><Link href="/shop">Field haulers</Link></div></div><div><h4>Assistance</h4><div className="footer-links"><Link href="/contact">Technical support</Link><Link href="/contact">Repairs & care</Link><Link href="/contact">Expedition dispatch</Link></div></div><div><h4>Direct inquiries</h4><div className="footer-links"><a href="mailto:khadijahpk20002@gmail.com">khadijahpk20002@gmail.com</a><a href="https://wa.me/918714208395">+91 8714208395</a><a href="https://instagram.com/kdjah.vision">{BRAND_NAME} on Instagram</a></div></div></div><div className="footer-bottom"><span>&#169; 2026 {BRAND_NAME}</span><span>Thoughtfully made for the wild.</span></div></div></footer>}
