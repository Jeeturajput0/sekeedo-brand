"use client";

export async function adminFetch(input: RequestInfo | URL, init?: RequestInit) {
  const first = await fetch(input, { ...init, cache: "no-store", credentials: "same-origin" });
  const target =
    typeof input === "string" ? input : input instanceof URL ? input.pathname : input.url;
  if (first.status !== 401 || target.includes("/api/admin/auth/refresh")) return first;
  const refreshed = await fetch("/api/admin/auth/refresh", {
    method: "POST",
    credentials: "same-origin",
  });
  if (!refreshed.ok) return first;
  return fetch(input, { ...init, cache: "no-store", credentials: "same-origin" });
}

export function adminUpload(
  input: string,
  body: FormData,
  onProgress: (percent: number) => void,
): Promise<Response> {
  const send = () =>
    new Promise<Response>((resolve, reject) => {
      const request = new XMLHttpRequest();
      request.open("POST", input);
      request.withCredentials = true;
      request.upload.onprogress = (event) => {
        if (event.lengthComputable) onProgress(Math.round((event.loaded / event.total) * 100));
      };
      request.onload = () =>
        resolve(
          new Response(request.responseText, {
            status: request.status,
            headers: {
              "Content-Type": request.getResponseHeader("Content-Type") ?? "application/json",
            },
          }),
        );
      request.onerror = () => reject(new Error("Network error while uploading the image."));
      request.ontimeout = () => reject(new Error("Image upload timed out. Try again."));
      request.send(body);
    });

  return (async () => {
    const first = await send();
    if (first.status !== 401 || input.includes("/api/admin/auth/refresh")) return first;
    const refreshed = await fetch("/api/admin/auth/refresh", {
      method: "POST",
      credentials: "same-origin",
    });
    return refreshed.ok ? send() : first;
  })();
}
