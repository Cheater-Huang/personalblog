import "./globals.css";
import Navbar from "@/components/Navbar";
import {getAllPosts} from "@/lib/posts";
import {getAllNovels,getChaptersByNovel} from "@/lib/novels";

export const metadata={title:"故都灵の赛博小屋",description:"苍山负雪，浮生尽歇。故都灵的生活随笔、议论与原创小说。",icons:{icon:"/avatar.jpg"}};
export default function RootLayout({children}:{children:React.ReactNode}){
  const items=[
    ...getAllPosts().map(p=>({title:p.title,href:"/blog/"+p.slug.join("/"),detail:p.category+" · "+p.description})),
    ...getAllNovels().flatMap(n=>{
      const href="/projects/"+n.slug;
      return [{title:n.title,href,detail:"小说 · "+n.status},
        ...getChaptersByNovel(n.slug).map(c=>({title:c.title,href:href+"/"+c.slug,detail:n.title}))];
    })
  ];
  return <html lang="zh-CN"><body><Navbar items={items}/><main>{children}</main></body></html>
}
