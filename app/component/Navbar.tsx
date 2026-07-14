import Link from "next/link";
export default function Navbar() {
  return (
    <div className="flex gap-10 justify-between">
      <Link href="/">home</Link>
      <Link href="/about">about</Link>
    
      <Link href="/product/1">product</Link>
    </div>
  );
}
