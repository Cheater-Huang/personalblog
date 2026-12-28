"use client";
import Link from "next/link";
import {useState} from "react";
import Icon from "./Icon";

const verses=["欲与少时借轻狂，满盘皆输亦文章。","愿乘秋风去，以月赌人间。","浪子何须悲盛世，潜龙亦可傲春秋。","少时耻笑太白语，今朝已解对影忧。"];
export function Verse(){
  const [i,set]=useState(0);
  return <div className="verse"><Link href="/blog/生活/中秋小记">{verses[i]}</Link>
    <button aria-label="换一句诗" title="换一句诗" onClick={()=>set((i+1)%verses.length)}>↻</button></div>
}

export function Moon({poems}:{poems:string[][]}){
  const [i,set]=useState(poems.length-1);
  if(!poems.length)return null;
  const [title,...lines]=poems[i];
  const date=lines.pop();
  return <section className="moon">
    <div className="phase">{poems.map(([name],j)=>
      <button key={name} title={2019+j+" · "+name} aria-label={2019+j+"年 "+name} aria-pressed={i===j} onClick={()=>set(j)}>
        <i style={{background:"linear-gradient(90deg,#22314a 50%,#f5dfac 50%)"}}>
          <b style={{transform:"scaleX("+Math.cos(Math.PI*j/(poems.length-1))+")",background:j<poems.length/2?"#22314a":"#f5dfac"}}/>
        </i>{2019+j}</button>)}</div>
    <div aria-live="polite" key={title}><h2>{title}</h2>
      {lines.map(line=><p key={line}>{line}</p>)}
    </div>
    <footer>{date}<Link href="/blog/生活/中秋小记">中秋小记 <Icon name="arrow"/></Link></footer>
  </section>
}
