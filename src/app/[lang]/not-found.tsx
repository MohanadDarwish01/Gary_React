import Link from "next/link";
export default function NotFound() { return <div className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center gap-5 px-5 text-center"><h1 className="text-6xl font-black">404</h1><p>Page not found / الصفحة غير موجودة</p><Link href="/ar" className="rounded-xl bg-primary px-6 py-3 font-bold text-white">العودة للرئيسية</Link></div>; }
