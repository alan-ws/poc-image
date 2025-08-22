import { type NextRequest } from "next/server";
import serveResizedImage from "./app/script";

export const config = {
    matcher: '/_next/image',
}

export default function handler(req: NextRequest) {
    return serveResizedImage(req.url)
}
