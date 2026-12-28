import {Start} from "./Reader";
import Link from "next/link";
import Image from "next/image";
import {getAllPosts} from "@/lib/posts";
import {getAllNovels,getChaptersByNovel} from "@/lib/novels";
import Icon from "./Icon";

export function Essays({limit,category}:{limit?:number,category?:string}){
  return getAllPosts().filter(p=>!category||p.category===category).slice(0,limit).map(p=>
    <Link key={p.slug.join("/")} className="entry" href={"/blog/"+p.slug.join("/")}>
      <span className="tag" data-cat={p.category}>{p.category}</span>
      <div><h3>{p.title}</h3><p>{p.description}</p></div>
      <time dateTime={p.date}>{p.date.replaceAll("-",".")}</time>
    </Link>)
}

export function Books({limit}:{limit?:number}){
  return getAllNovels().slice(0,limit).map(n=>{
    const chapters=getChaptersByNovel(n.slug);
    const url="/projects/"+n.slug;
    return <div className="volume" key={n.slug}>
      <Link href={url} aria-label={n.title}><Image src="/novel.webp" alt="" width={132} height={198}/></Link>
      <div>
        <small><span className="tag">{n.status}</span> 共 {chapters.length} 节</small>
        <h3><Link href={url}>{n.title}</Link></h3>
        <p>{n.description}</p>
        <div className="actions">{chapters.length>0&&<Start url={url} first={chapters[0].slug}/>}<Link href={url}>章节目录</Link></div>
      </div>
    </div>
  })
}

