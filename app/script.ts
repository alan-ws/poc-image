import fnv1a from "@sindresorhus/fnv1a";
const fnv1aUtf8Buffer = new Uint8Array(512);

export default function serveResizedImage(url: string) {
    const ul = (new URL(url)).searchParams.get("url")
    const sign = (new URL(ul!)).searchParams.get("sign")
    const cl = (new URL(ul!)).searchParams.delete("sign")

    const all = [url, "images.unsplash.com", "my_secret_key"]
        .filter(Boolean)
        .join(':');

    const signature = fnv1a(all, { utf8Buffer: fnv1aUtf8Buffer }).toString(16);
    const signatureVersion = "v2"
    const verified = url.search(signature)
    console.log("signature ", signature)
    console.log("verified ", verified)
    if (verified < 0) {
        console.log("we got here")
        return new Response(
            `Invalid signature "${url ?? ''}" (version ${signatureVersion}) for "${url}" on identifier "${123}"`,
            { status: 400 }
        );
    }
}
