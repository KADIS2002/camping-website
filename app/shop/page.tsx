'use client';
import {useEffect,useMemo,useState} from 'react';
import {products} from '@/lib/products';
import {ProductCard} from '@/components/product-card';
import {getPricing} from '@/lib/pricing';

const categories=[
  {label:'All',slug:'all',category:'All'},
  {label:'Camping Gear',slug:'camping-gear',category:'Camping Gear'},
  {label:'Off-Road Accessories',slug:'off-road-accessories',category:'Off-Road Accessories'},
  {label:'Hiking & Trekking',slug:'hiking-trekking',category:'Hiking & Trekking Gear'},
  {label:'Survival & Outdoor',slug:'survival-outdoor',category:'Survival & Outdoor Equipment'},
];

export default function Shop(){
  const [category,setCategory]=useState('All');
  const [sort,setSort]=useState('Curated order');
  const [searchQuery,setSearchQuery]=useState('');

  useEffect(()=>{
    const params=new URLSearchParams(window.location.search);
    const slug=params.get('category');
    setSearchQuery(params.get('search')||'');
    const selected=categories.find(item=>item.slug===slug);
    if(selected)setCategory(selected.category);
  },[]);

  const selectCategory=(nextCategory:string,slug:string)=>{
    setCategory(nextCategory);
    const url=new URL(window.location.href);
    if(slug==='all')url.searchParams.delete('category');
    else url.searchParams.set('category',slug);
    window.history.replaceState(null,'',`${url.pathname}${url.search}${url.hash}`);
  };

  const clearSearch=()=>{
    setSearchQuery('');
    const url=new URL(window.location.href);
    url.searchParams.delete('search');
    window.history.replaceState(null,'',`${url.pathname}${url.search}${url.hash}`);
  };

  const visible=useMemo(()=>{
    const normalizedQuery=searchQuery.trim().toLowerCase().replace(/\s+/g,' ');
    const rows=products.filter(product=>{
      const matchesCategory=category==='All'||product.category===category;
      const searchableText=`${product.name} ${product.category}`.toLowerCase().replace(/\s+/g,' ');
      return matchesCategory&&(!normalizedQuery||searchableText.includes(normalizedQuery));
    });
    if(sort==='Price low to high')rows.sort((a,b)=>getPricing(a).finalPrice-getPricing(b).finalPrice);
    if(sort==='Price high to low')rows.sort((a,b)=>getPricing(b).finalPrice-getPricing(a).finalPrice);
    if(sort==='Name A-Z')rows.sort((a,b)=>a.name.localeCompare(b.name));
    return rows;
  },[category,searchQuery,sort]);

  return <main className="wrap">
    <header className="catalog-intro"><div><span className="eyebrow eyebrow-dot">Field master catalog · Series 04</span><h1 className="display">The Expedition Vault</h1><p className="body-lead">Purposeful equipment for hard weather, high places, and the long way out.</p></div><div className="panel catalog-count"><b>{visible.length}</b> pieces in this collection <span>· Field tested</span></div></header>
    <nav className="filter-row" aria-label="Product categories">{categories.map(item=><button key={item.slug} type="button" onClick={()=>selectCategory(item.category,item.slug)} className={`pill ${category===item.category?'active':''}`} aria-pressed={category===item.category}>{item.label}</button>)}</nav>
    <section className="catalog-results" aria-live="polite"><div className="results-toolbar"><span>{visible.length} {visible.length===1?'piece':'pieces'} in this collection</span><div className="results-toolbar-actions">{searchQuery&&<button className="clear-search" type="button" onClick={clearSearch}>Clear search</button>}<label className="sort-label">Sort by <select aria-label="Sort products" value={sort} onChange={event=>setSort(event.target.value)}><option>Curated order</option><option>Price low to high</option><option>Price high to low</option><option>Name A-Z</option></select></label></div></div>{visible.length?<div className="product-grid results-grid">{visible.map(product=><ProductCard key={product.id} product={product}/>)}</div>:<div className="empty"><span className="material-symbols-outlined">search_off</span><h2 className="h2">No products found</h2><p>{searchQuery?<>No products match “{searchQuery}”. <button type="button" className="clear-search" onClick={clearSearch}>Clear search</button></>:'Choose a different category to continue browsing.'}</p></div>}</section>
  </main>;
}
