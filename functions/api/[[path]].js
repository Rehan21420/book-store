export async function onRequest(context) {
  const SUPABASE_KEY = "sb_publishable_E6d9b1I5sOBDbPdgj1YumQ_KAPmQ__8";
  const url = new URL(context.request.url);
  const targetPath = url.pathname.replace(/^\/api/, "");
  const targetUrl = "https://dpkbgcshxzxeekweswbr.supabase.co" + targetPath + url.search;

  const headers = new Headers();
  headers.set("apikey", SUPABASE_KEY);
  if (SUPABASE_KEY.startsWith("eyJ")) {
    headers.set("Authorization", "Bearer " + SUPABASE_KEY);
  }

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
