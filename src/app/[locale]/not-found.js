import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center justify-center">
      <div className="edge text-center">
        <p className="eyebrow">Error 404</p>
        <h1 className="display mt-5 text-5xl text-cream sm:text-7xl">
          Página no encontrada
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sand">
          Page not found · Página não encontrada
        </p>
        <Link href="/" className="btn-gold mt-9">
          Alpha Tours
        </Link>
      </div>
    </section>
  );
}
