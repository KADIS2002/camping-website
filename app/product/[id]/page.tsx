import {notFound} from 'next/navigation';import {products} from '@/lib/products';import {ProductDetail} from '@/components/product-detail';
export function generateStaticParams(){return products.map(p=>({id:p.id}))}
export default async function ProductPage({params}:{params:Promise<{id:string}>}){const {id}=await params;const product=products.find(p=>p.id===id);if(!product)notFound();return <main className="wrap"><div className="eyebrow" style={{paddingTop:26}}>Catalog / {product.category} / {product.name}</div><ProductDetail product={product}/></main>}
