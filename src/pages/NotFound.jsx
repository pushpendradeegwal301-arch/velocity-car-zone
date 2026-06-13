import { Helmet } from "react-helmet-async";
import Button from "../components/Button";

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>404 - Page Not Found | Velocity Car Zone Demo</title>
        <meta name="description" content="Page not found. Return to Velocity Car Zone Demo homepage to browse our inventory." />
      </Helmet>
      <section className="container-site grid min-h-[65vh] place-items-center py-20 text-center"><div><p className="text-sm font-black uppercase tracking-[0.2em] text-amber-600">404</p><h1 className="mt-3 text-5xl font-black">This road ends here.</h1><p className="mx-auto mt-5 max-w-md text-lg">The page or vehicle you requested could not be found.</p><Button to="/" className="mt-8">Return home</Button></div></section>
    </>
  );
}
