export async function onRequest(context) {
  const SUPABASE_KEY = context.env.SUPABASE_KEY || "";
  const url = new URL(context.request.url);
  const targetPath = url.pathname.replace(/^\/api/, "");
  const targetUrl = "https://dpkbgcshxzxeekweswbr.supabase.co" + targetPath + url.search;

  const headers = new Headers();
  if (SUPABASE_KEY) headers.set("apikey", SUPABASE_KEY);

  const contentType = context.request.headers.get("content-type");
  const prefer = context.request.headers.get("prefer");
  if (contentType) headers.set("content-type", contentType);
  if (prefer) headers.set("prefer", prefer);

  const init = {
    method: context.request.method,
    headers: headers,
  };

  if (context.request.method !== "GET" && context.request.method !== "HEAD") {
    init.body = await context.request.text();
  }

  const response = await fetch(targetUrl, init);
  const bodyText = await response.text();

  return new Response(bodyText, {
    status: response.status,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
