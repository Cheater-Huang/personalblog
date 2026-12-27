import Link from "next/link";
import Icon from "@/components/Icon";
import {Books,Essays} from "@/components/Library";

export default function Home(){
  return <>
    <section className="hero">
      <div className="wrap">
        <div className="stars" aria-hidden="true">✦</div>
        <h1>故都灵</h1>
        <p>苍山负雪，浮生尽歇</p>
        <div className="social">
          <a aria-label="GitHub" href="https://github.com/Cheater-Huang"><Icon name="github"/></a>
          <a aria-label="X" href="https://x.com/huang37861"><Icon name="x"/></a>
          <a aria-label="邮箱" href="mailto:3395126648@qq.com"><Icon name="mail"/></a>
        </div>
      </div>
    </section>
    <div className="wrap shelves">
      <section>
        <div className="heading"><Icon name="feather"/><h2>最新随笔</h2><Link href="/blog">查看全部 <Icon name="arrow"/></Link></div>
        <Essays limit={5}/>
      </section>
      <section>
        <div className="heading"><Icon name="book"/><h2>我的小说</h2><Link href="/projects">全部小说 <Icon name="arrow"/></Link></div>
        <Books limit={1}/>
      </section>
    </div>
  </>
}
