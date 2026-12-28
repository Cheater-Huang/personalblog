import Link from "next/link";
import Icon from "@/components/Icon";
import {Books,Essays} from "@/components/Library";
import {Moon,Verse} from "@/components/Moon";
import {getPostBySlug} from "@/lib/posts";

export default function Home(){
  const {content}=getPostBySlug(["生活","中秋小记"]);
  const poems=Array.from(content.matchAll(/<div className="text-center font-xingkai"[^>]*>([\s\S]*?)<\/div>/g),
    block=>Array.from(block[1].matchAll(/<p[^>]*>(.*?)<\/p>/g),line=>line[1].trim().replace(/^—+/,"")));
  return <>
    <section className="hero">
      <div className="snow" aria-hidden="true"/>
      <div className="wrap">
        <div className="motto">苍山负雪　浮生尽歇</div>
        <h1>故都灵<Link href="/about" aria-label="致访客">故都<br/>灵印</Link></h1>
        <Verse/>
        <div className="social"><a href="mailto:3395126648@qq.com"><Icon name="mail"/>3395126648@qq.com</a></div>
      </div>
    </section>
    <div className="wrap">
      <div className="front">
        <Link className="west" href="/blog/生活/西风的尽头">
          <small>卷首文章　·　2026.06.23</small>
          <h2>西风的尽头</h2>
          <p>江湖渺远，后会无期。</p>
          <span>阅读全文 <Icon name="arrow"/></span>
        </Link>
        <Moon poems={poems}/>
      </div>
      <div className="shelves">
        <section>
          <div className="heading"><Icon name="feather"/><h2>近来落笔</h2><Link href="/blog">全部随笔 <Icon name="arrow"/></Link></div>
          <Essays limit={5}/>
        </section>
        <section>
          <div className="heading"><Icon name="book"/><h2>小说书架</h2><Link href="/projects">全部小说 <Icon name="arrow"/></Link></div>
          <Books limit={1}/>
          <Link className="guest" href="/about#guest">故人来访 <span>留几句话 <Icon name="arrow"/></span></Link>
        </section>
      </div>
    </div>
  </>
}

