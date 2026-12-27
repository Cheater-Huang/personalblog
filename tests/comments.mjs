import {DatabaseSync} from "node:sqlite";
import {readFileSync} from "node:fs";
import assert from "node:assert/strict";
import {onRequest} from "../comment-service/functions/api/comments.js";

const db = new DatabaseSync(":memory:");
db.exec(readFileSync("migrations/0001_comments.sql","utf8"));
const DB = {prepare(sql) {
  const stmt = db.prepare(sql);
  return {bind(...args) {
    return {
      all: () => ({results:stmt.all(...args)}),
      run: () => ({meta:stmt.run(...args)})
    };
  }};
}};
const request = (page, body, origin="https://gudulingblog.pages.dev") => onRequest({
  env:{DB},
  request:new Request("https://blog.test/api/comments?page="+encodeURIComponent(page),body ? {
    method:"POST", headers:{"Content-Type":"application/json",Origin:origin},body:JSON.stringify(body)
  } : {})
});
const page="生活/立秋";
const body={nickname:"",content:"测试",parent_id:null};
assert.equal((await request(page, body)).status,201);
const [first]=await (await request(page)).json();
assert.equal(first.nickname,"匿名用户");
const reply={...body,parent_id:first.id};
assert.equal((await request(page,reply)).status,201);
assert.equal((await request("about",reply)).status,409);
assert.deepEqual(await (await request("about")).json(),[]);
assert.equal((await request(page,body,"https://other.test")).status,403);
assert.equal((await request(page,{...body,content:" "})).status,400);
assert.equal((await (await request(page)).json()).length,2);
db.close();
console.log("Comment checks passed");

