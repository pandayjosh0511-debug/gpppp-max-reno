import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';
const links = [['Home','/'],['About','/about'],['Services','/services'],['Projects','/projects'],['Products','/shop'],['Contact','/contact']];
export function Header(){
 const [open,setOpen]=useState(false);
 const {count,open:openCart}=useCart();
 const location=useLocation();
 useEffect(()=>setOpen(false),[location.pathname]);
 return <header className="reno-header fixed inset-x-0 top-0 z-50 bg-white border-b border-gray-200 text-gray-900">
 <div className="container-lux flex h-20 items-center justify-between gap-4">
 <Link to="/" className="text-2xl font-bold tracking-tight text-[#437943]"><span className="font-extrabold">RENO</span><span className="font-light text-gray-500">DECKS</span></Link>
 <nav aria-label="Main navigation" className="hidden lg:flex gap-6">{links.map(([label,path])=><NavLink end={path==='/'} key={path} to={path} className={({isActive})=>isActive?'font-bold text-[#397a43]':'font-medium text-gray-800 hover:text-[#397a43]'}>{label}</NavLink>)}</nav>
 <div className="flex items-center gap-4"><button aria-label="Open cart" onClick={openCart} className="flex items-center gap-1"><ShoppingBag size={21}/>{count>0&&count}</button><Link to="/contact" className="hidden md:inline-flex btn-primary">Request a quote</Link><button className="lg:hidden p-2" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div>
 </div>
 {open&&<nav aria-label="Mobile navigation" className="lg:hidden bg-white border-t border-gray-200 px-6 py-3 max-h-[75dvh] overflow-y-auto">{links.map(([label,path])=><NavLink end={path==='/'} key={path} to={path} onClick={()=>setOpen(false)} className="block py-3 border-b border-gray-100 text-lg font-medium">{label}</NavLink>)}<Link to="/contact" onClick={()=>setOpen(false)} className="btn-primary my-4">Request a quote</Link></nav>}
 </header>;
}
