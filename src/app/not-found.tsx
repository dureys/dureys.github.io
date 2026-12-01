import { Navbar } from '@/components/layout/Navbar';

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main" className="wrap py-28">
        <p className="mono-label mb-6">404</p>
        <h1 className="max-w-2xl text-5xl font-medium leading-none md:text-7xl">This page is not here.</h1>
        <a href="/" className="link mt-10 inline-block text-lg">
          Back to the start
        </a>
      </main>
    </>
  );
}
