'use client';

import Link from 'next/link';
import {createContext,useCallback,useContext,useEffect,useRef,useState,type ReactNode} from 'react';

type ToastProduct={name:string;image:string};
type ToastEntry={id:number;message:string;product?:ToastProduct;leaving:boolean};
type ToastContextValue={showToast:(message:string,product?:ToastProduct)=>void};

const ToastContext=createContext<ToastContextValue|null>(null);

export function ToastProvider({children}:{children:ReactNode}){
  const [toast,setToast]=useState<ToastEntry|null>(null);
  const timerRef=useRef<ReturnType<typeof setTimeout>|null>(null);
  const startedAtRef=useRef(0);
  const remainingRef=useRef(3000);
  const nextIdRef=useRef(0);

  const clearTimer=useCallback(()=>{
    if(timerRef.current){clearTimeout(timerRef.current);timerRef.current=null}
  },[]);

  const dismiss=useCallback(()=>{
    clearTimer();
    setToast(null);
  },[clearTimer]);

  const expire=useCallback(()=>{
    setToast(current=>current?{...current,leaving:true}:null);
    timerRef.current=setTimeout(()=>setToast(null),240);
  },[]);

  const startTimer=useCallback((duration:number)=>{
    clearTimer();
    startedAtRef.current=Date.now();
    timerRef.current=setTimeout(expire,duration);
  },[clearTimer,expire]);

  const showToast=useCallback((message:string,product?:ToastProduct)=>{
    clearTimer();
    remainingRef.current=3000;
    setToast({id:++nextIdRef.current,message,product,leaving:false});
  },[clearTimer]);

  useEffect(()=>{
    if(!toast)return;
    remainingRef.current=3000;
    startTimer(remainingRef.current);
    return clearTimer;
  },[toast?.id,startTimer,clearTimer]);

  const pauseTimer=()=>{
    if(!timerRef.current)return;
    clearTimer();
    remainingRef.current=Math.max(0,remainingRef.current-(Date.now()-startedAtRef.current));
  };
  const resumeTimer=()=>{
    if(toast&&!toast.leaving)startTimer(remainingRef.current);
  };

  return <ToastContext.Provider value={{showToast}}>
    {children}
    <div className="toast-region" aria-live="polite" aria-atomic="true">
      {toast&&<div className={`site-toast ${toast.leaving?'is-leaving':''}`} role="status" onMouseEnter={pauseTimer} onMouseLeave={resumeTimer}>
        <span className="toast-check" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="m4 10 4 4 8-9"/></svg></span>
        {toast.product&&<img className="toast-thumbnail" src={toast.product.image} alt="" onError={event=>{const image=event.currentTarget;image.onerror=null;image.src='/images/products/placeholder.svg'}}/>}
        <span className="toast-copy"><strong>{toast.message}</strong>{toast.product&&<small>{toast.product.name}</small>}<Link href="/cart" onClick={dismiss}>View cart</Link></span>
        <button className="toast-close" type="button" aria-label="Dismiss notification" onClick={dismiss}>×</button>
      </div>}
    </div>
  </ToastContext.Provider>;
}

export function useToast(){
  const value=useContext(ToastContext);
  if(!value)throw new Error('useToast requires ToastProvider');
  return value;
}
