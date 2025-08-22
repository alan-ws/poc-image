import fnv1a from "@sindresorhus/fnv1a";
import Image from "next/image";

const url = 'https://images.unsplash.com/photo-1755120828027-f4833b8a0940'
const fnv1aUtf8Buffer = new Uint8Array(512);

export default function Home() {
  const signature = fnv1a([url, "images.unsplash.com", "my_secret_key"].join(":"), { utf8Buffer: fnv1aUtf8Buffer }).toString(16)
  const imgUrl = new URL(url)
  imgUrl.searchParams.append('sign', signature)
  imgUrl.searchParams.append('sv', "v2")
  return <>
    <h1>IMAGES</h1>
    <div style={{ position: "relative", width: "250px", height: "250px" }}>
      <Image fill alt="hi" src={imgUrl.toString()} sizes="(max-width: 768px) 500px, (max-width: 1200px) 250px, 125px" />
    </div>
  </>
}
