import Link from "next/link";

export default function NotFound() {
  return (
    <main className="bg-[#F5F4EF] text-[#171717]">
      <div className="editorial-container py-24 md:py-32 max-w-[740px] space-y-6">
        <h1 className="type-page-title text-[#171717]">Page not found.</h1>
        <p className="type-body-secondary">
          The page you are looking for does not exist or has moved to an updated portfolio address.
        </p>
        <div className="flex flex-wrap items-center gap-6 pt-2">
          <Link
            href="/"
            className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-[4px] bg-[#244BFF] hover:bg-[#1A3CD6] text-white text-[16px] font-medium transition-colors duration-150"
          >
            Return home
          </Link>
          <Link
            href="/#work"
            className="inline-flex items-center min-h-[44px] text-[16px] font-medium editorial-link"
          >
            View selected work
          </Link>
        </div>
      </div>
    </main>
  );
}
