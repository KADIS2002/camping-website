'use client';

import Image from 'next/image';
import {useState} from 'react';
import {BRAND_LOGO,BRAND_NAME} from '@/lib/brand';

export function BrandLogo(){
  const [imageFailed,setImageFailed]=useState(false);

  return <span className="brand-logo">
    {!imageFailed&&<Image src={BRAND_LOGO} width={44} height={44} alt={`${BRAND_NAME} logo`} onError={()=>setImageFailed(true)}/>}
    {imageFailed&&<svg viewBox="0 0 44 44" role="img" aria-label={`${BRAND_NAME} logo`}>
      <circle cx="22" cy="22" r="22" fill="#000"/>
      <path d="M8 30 18 13 28 30H8Z M20 30 30 17 39 30H20Z" fill="#fff"/>
    </svg>}
  </span>;
}
