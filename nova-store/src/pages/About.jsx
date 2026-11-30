import { Link } from 'react-router-dom';
import SafeImage from '../components/SafeImage.jsx';

export default function About() {
  return (
    <div className="container-x py-12">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <h1 className="text-4xl leading-tight">A modern wardrobe with roots in heritage</h1>
          <p className="mt-5 max-w-prose leading-relaxed text-muted">
            NOVA Kshatra is a menswear and lifestyle edit shaped by the visual language of India’s historic warrior traditions, temple architecture and enduring craftsmanship. We bring that sense of purpose into contemporary clothing, footwear and everyday carry.
          </p>
          <p className="mt-4 max-w-prose leading-relaxed text-muted">
            The collection focuses on strong silhouettes, useful details and pieces designed to earn their place in a modern man’s wardrobe. Heritage is our inspiration; everyday wearability is our standard.
          </p>
          <Link to="/shop" className="btn-primary mt-7">
            Shop the range
          </Link>
        </div>
        <SafeImage
          src="/images/promo.jpg"
          alt="Folded clothing on a wooden shelf"
          className="aspect-[4/3] w-full rounded-md"
        />
      </div>

      <div className="mt-16 grid gap-8 border-t border-line pt-10 md:grid-cols-3">
        <section>
          <h2 className="font-sans text-base font-bold tracking-normal">Shipping</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Orders ship within 1 to 2 working days. Delivery takes 3 to 5 working days across India.
            Shipping is ₹149, and free on orders above ₹2,999.
          </p>
        </section>
        <section>
          <h2 className="font-sans text-base font-bold tracking-normal">Returns</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Return unused items in their original packaging within 30 days for a full refund.
          </p>
        </section>
        <section>
          <h2 className="font-sans text-base font-bold tracking-normal">Warranty</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Selected gear carries a 12-month warranty against manufacturing defects.
          </p>
        </section>
      </div>
    </div>
  );
}
