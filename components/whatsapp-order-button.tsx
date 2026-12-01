'use client';
import {useState} from 'react';
import {useCart,type CartLine} from '@/components/cart';
import {WHATSAPP_NUMBER} from '@/lib/config';
import {products,type Product} from '@/lib/products';
import {formatPrice,getPricing} from '@/lib/pricing';

type Props={product?:Product;quantity?:number;color?:string;className?:string};

export function WhatsAppOrderButton({product,quantity=1,color=product?.colors[0],className='button wide'}:Props){
  const {lines,add}=useCart();
  const [emptyMessage,setEmptyMessage]=useState(false);

  const handleOrder=()=>{
    const orderLines:CartLine[]=lines.map(line=>({...line}));
    if(product){
      const capacity='3P';
      const existing=orderLines.find(line=>line.id===product.id&&line.color===(color||product.colors[0])&&line.capacity===capacity);
      if(existing)existing.qty+=quantity;
      else orderLines.push({id:product.id,qty:quantity,color:color||product.colors[0],capacity});
      add(product,quantity,color||product.colors[0],capacity);
    }
    if(!orderLines.length){setEmptyMessage(true);return}
    setEmptyMessage(false);

    const subtotal=orderLines.reduce((sum,line)=>{
      const item=products.find(entry=>entry.id===line.id);
      return sum+(item?getPricing(item).finalPrice*line.qty:0);
    },0);
    const itemRows=orderLines.map((line,index)=>{
      const item=products.find(entry=>entry.id===line.id);
      if(!item)return '';
      return `${index+1}. ${item.name} x${line.qty} - ${formatPrice(getPricing(item).finalPrice*line.qty)}`;
    }).filter(Boolean);
    const saleRows=[...new Set(orderLines.map(line=>line.id))].flatMap(id=>{
      const item=products.find(entry=>entry.id===id);
      if(!item)return [];
      const pricing=getPricing(item);
      return pricing.onSale?[`${item.name} was ${formatPrice(pricing.originalPrice)}, now ${formatPrice(pricing.finalPrice)}`]:[];
    });
    const fixedLines=[
      "Hello Northwood Expedition! I'd like to place an order:",
      '',
      ...itemRows,
      '',
      `Subtotal: ${formatPrice(subtotal)}`,
      ...(saleRows.length?[`Sale items: ${saleRows.join('; ')}`]:[]),
      'Delivery and taxes: to be confirmed',
      '',
      'Please confirm availability and share the payment and delivery details.',
      'My name:',
      'Delivery address:',
    ];
    let message=fixedLines.join('\n');
    if(message.length>1500){
      const rows=[...itemRows];
      while(rows.length>1){
        const omitted=itemRows.length-rows.length;
        message=[fixedLines[0],'',...rows,...(omitted?[`...and ${omitted} more cart lines`]:[]),'',`Subtotal: ${formatPrice(subtotal)}`,...(saleRows.length?[`Sale items: ${saleRows.join('; ')}`]:[]),'Delivery and taxes: to be confirmed','','Please confirm availability and share the payment and delivery details.','My name:','Delivery address:'].join('\n');
        if(message.length<=1500)break;
        rows.pop();
      }
    }
    const url=`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url,'_blank','noopener,noreferrer');
  };

  return <div className="whatsapp-order-action">
    <button type="button" className={className} onClick={handleOrder}>
      <svg viewBox="0 0 24 24" aria-hidden="true" className="whatsapp-order-icon"><path d="M12.03 6.17a5.77 5.77 0 0 0-5.77 5.77c0 1.3.38 2.27 1.02 3.29l-.58 2.13 2.18-.58a5.77 5.77 0 1 0 3.15-10.61Zm3.4 8.25c-.15.4-.84.77-1.17.82-.3.04-.68.06-1.1-.07-.25-.08-.57-.19-.98-.37-1.74-.75-2.88-2.5-2.97-2.62-.08-.11-.7-.94-.7-1.79s.45-1.27.61-1.45c.16-.17.34-.21.46-.21h.33c.11 0 .25-.04.39.3.15.35.49 1.2.54 1.29.04.09.07.19.01.3-.06.12-.09.19-.17.29l-.26.31c-.09.09-.18.18-.08.36.11.18.46.76.99 1.22.67.61 1.24.79 1.42.88.18.09.28.07.39-.05.1-.12.44-.52.56-.7.12-.18.24-.15.4-.09.16.06 1.01.48 1.18.56.17.09.29.13.33.2.04.08 0 .44-.1.84ZM12 2a10 10 0 0 0-8.56 15.18L2 22l4.98-1.31A10 10 0 1 0 12 2Z"/></svg>
      ORDER ON WHATSAPP
    </button>
    <small>You'll continue on WhatsApp to confirm your order.</small>
    {emptyMessage&&<small className="whatsapp-empty-message" role="status">Your cart is empty</small>}
  </div>;
}
