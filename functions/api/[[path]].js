export async function onRequest(context) {
  const SUPABASE_KEY = "sb_secret_1P8Fk6b4pJYY1wnDExNuRQ_irrpff3b";
  const url = new URL(context.request.url);
  const targetPath = url.pathname.replace(/^\/api/, "");

  const allowedPaths = ["/rest/v1/orders", "/rest/v1/reviews"];
  const allowedMethods = ["GET", "POST"];
  if (!allowedPaths.includes(targetPath) || !allowedMethods.includes(context.request.method)) {
    return new Response(JSON.stringify({ error: "Not allowed" }), {
      status: 403,
      headers: { "Content-Type": "application/json" }
    });
  }

  const targetUrl = "https://dpkbgcshxzxeekweswbr.supabase.co" + targetPath + url.search;

  const headers = new Headers();
  headers.set("apikey", SUPABASE_KEY);

  const contentType = context.request.headers.get("content-type");
  const prefer = context.request.headers.get("prefer");
  if (contentType) headers.set("content-type", contentType);
  if (prefer) headers.set("prefer", prefer);

  const init = {
    method: context.request.method,
    headers: headers,
  };

  if (context.request.method === "POST") {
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
