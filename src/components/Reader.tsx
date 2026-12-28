"use client";
import Link from "next/link";
import {useEffect,useState} from "react";

export function Start({url,first}:{url:string,first:string}){
  const [saved,set]=useState("");
  useEffect(()=>{
    try{
      const last=localStorage.getItem(url);
      if(last?.startsWith(url+"/")) set(last);
    }catch{}
  },[url]);
  return <Link href={saved||url+"/"+first}>{saved?"继续阅读":"开始阅读"} →</Link>
}

export default function Reader(){
  const [size,resize]=useState(18);
  const [night,toggle]=useState(false);
  const [progress,update]=useState(0);
  useEffect(()=>{
    try{
      const path=decodeURIComponent(location.pathname).replace(/\/$/,"");
      if(path.startsWith("/projects/"))localStorage.setItem(path.slice(0,path.lastIndexOf("/")),path);
      const px=Number(localStorage.getItem("fontSize"));
      if(px>=16&&px<=26)resize(px);
      toggle(localStorage.getItem("night")==="true");
    }catch{}
    const article=document.querySelector("article")!;
    function measure(){
      const rect=article.getBoundingClientRect();
      update(Math.min(100,Math.max(0,100*(innerHeight-rect.top)/rect.height)));
    }
    const observer=new ResizeObserver(measure);
    observer.observe(article);
    window.addEventListener("scroll",measure,{passive:true});
    return ()=>{observer.disconnect();window.removeEventListener("scroll",measure)};
  },[]);
  useEffect(()=>{
    const article=document.querySelector("article")!;
    article.style.fontSize=size+"px";
    article.closest(".min-h-screen")?.classList.toggle("night",night);
  },[size,night]);
  function change(px:number,dark:boolean){
    resize(px);toggle(dark);
    try{localStorage.setItem("fontSize",String(px));localStorage.setItem("night",String(dark))}catch{}
  }
  return <div className="reader">
    <div style={{width:progress+"%"}}/>
    <button aria-label="缩小字号" disabled={size<=16} onClick={()=>change(size-2,night)}>A−</button>
    <span>{size}</span>
    <button aria-label="放大字号" disabled={size>=26} onClick={()=>change(size+2,night)}>A+</button>
    <button onClick={()=>change(size,!night)}>{night?"日间":"夜读"}</button>
  </div>
}
