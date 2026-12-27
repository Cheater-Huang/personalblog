import {Essays} from "@/components/Library";
import {getAllCategories} from "@/lib/posts";
export default function Blog(){
  return <div className="archive wrap"><h1>随笔</h1>{getAllCategories().map(c=><section key={c}><h2>{c}</h2><Essays category={c}/></section>)}</div>
}
