const origin = "https://gudulingblog.pages.dev";
const cors = {
  "Access-Control-Allow-Origin": origin,
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Max-Age": "86400",
};
const respond = (data, status = 200) =>
  Response.json(data, {status, headers: {...cors, "Cache-Control": "no-store"}});

export async function onRequest({request, env}) {
  if (request.method === "OPTIONS") return new Response(null, {status:204, headers:cors});
  const url = new URL(request.url);
  const page = url.searchParams.get("page");
  if (!page || page.length > 512) return respond(null, 400);
  try {
    if (request.method === "GET") {
      const {results} = await env.DB.prepare(
        "SELECT id,nickname,content,created_at,parent_id FROM comments WHERE page=? ORDER BY created_at"
      ).bind(page).all();
      return respond(results);
    }
    if (request.method !== "POST") return respond(null, 405);
    if (request.headers.get("Origin") !== origin ||
        !request.headers.get("Content-Type")?.startsWith("application/json")) return respond(null, 403);
    if (Number(request.headers.get("Content-Length")) > 16384) return respond(null, 413);
    const body = await request.json().catch(() => null);
    const {nickname, content, parent_id: parent} = body ?? {};
    if (typeof nickname !== "string" || nickname.length > 40 ||
        typeof content !== "string" || !content.trim() || content.length > 2000 ||
        (parent !== null && (typeof parent !== "string" || parent.length > 128))) return respond(null, 400);
    const result = await env.DB.prepare(
      `INSERT INTO comments (id,page,nickname,content,created_at,parent_id)
       SELECT ?,?,?,?,?,? WHERE ? IS NULL OR EXISTS
       (SELECT 1 FROM comments WHERE id=? AND page=?)`
    ).bind(crypto.randomUUID(),page,nickname.trim() || "匿名用户",content.trim(),
      new Date().toISOString(),parent,parent,parent,page).run();
    return result.meta.changes ? respond({ok:true},201) : respond(null,409);
  } catch (error) {
    console.error("Comment database unavailable", error.message);
    return respond(null,503);
  }
}

