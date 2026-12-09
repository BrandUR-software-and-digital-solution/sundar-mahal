import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center bg-ivory-50 pt-[68px]">
      <div className="shell">
        <p className="eyebrow">404</p>
        <h1 className="d1 mt-4 max-w-2xl text-charcoal-900">
          This page has moved on
        </h1>
        <p className="mt-5 max-w-md text-[15.5px] leading-relaxed text-charcoal-600">
          The page you were looking for is not here. The five halls, the gallery
          and the enquiry form all are.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-primary">
            Back to the home page
          </Link>
          <Link href="/halls" className="btn btn-outline">
            See the halls
          </Link>
        </div>
      </div>
    </section>
  );
}
