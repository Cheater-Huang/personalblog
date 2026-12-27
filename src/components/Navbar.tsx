"use client";
import Link from "next/link";
import Image from "next/image";
import {usePathname} from "next/navigation";
import {useRef,useState} from "react";
import Icon from "./Icon";

type Item = {title:string, href:string, detail:string};
export default function Navbar({items}:{items:Item[]}) {
  const path=usePathname();
  const dialog=useRef<HTMLDialogElement>(null);
  const [query,setQuery]=useState("");
  const results=items.filter(i=>(i.title+i.detail).toLowerCase().includes(query.trim().toLowerCase()));
  return <header className={path==="/"?"landing":""}>
    <div className="wrap bar">
      <Link href="/" className="brand" aria-label="故都灵の赛博小屋">
        <Image src="/avatar.jpg" alt="" width={40} height={40}/><span>故都灵の赛博小屋</span>
      </Link>
      <nav>{[["/","首页"],["/blog","随笔"],["/projects","小说"],["/about","致访客"]].map(([href,title])=>
        <Link key={href} href={href} aria-current={path===href||path.startsWith(href+"/")?"page":undefined}>{title}</Link>)}</nav>
      <button aria-label="搜索全站" onClick={()=>dialog.current?.showModal()}><Icon name="search"/></button>
    </div>
    <dialog ref={dialog} aria-label="搜索全站" onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
      <div className="flex gap-4 p-5 items-center"><Icon name="search"/>
        <input className="flex-1 min-w-0" placeholder="搜索随笔、小说、章节…" value={query} onChange={e=>setQuery(e.target.value)}/>
        <button aria-label="关闭" onClick={()=>dialog.current?.close()}>✕</button>
      </div>
      <div className="overflow-auto max-h-[55vh]">
        {results.map(i=><Link className="block p-4 border-t border-white/10 hover:bg-white/5" key={i.href} href={i.href} onClick={()=>dialog.current?.close()}>{i.title}<small className="block text-slate-400">{i.detail}</small></Link>)}
        {!results.length&&<p className="p-5">没有找到相关内容，试试其他关键词。</p>}
      </div>
    </dialog>
  </header>
}
