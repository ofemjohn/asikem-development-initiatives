import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center bg-navy-800 px-5 pt-24 text-center text-white">
      <div>
        <p className="font-display text-8xl text-gold-300">404</p>
        <h1 className="mt-4 text-4xl">We couldn’t find that page.</h1>
        <p className="mt-3 text-white/70">It may have moved. Try the homepage or get in touch.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Button href="/" variant="gold">Go home</Button>
          <Button href="/contact" variant="ghost-light">Contact us</Button>
        </div>
      </div>
    </section>
  );
}
