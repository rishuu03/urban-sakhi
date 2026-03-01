import Image from 'next/image';

export default function About() {
  return (
    <div className="bg-background-light">
      <section className="py-24 max-w-7xl mx-auto px-6 lg:px-12 text-center">
        <h1 className="text-5xl lg:text-7xl font-display italic mb-8">Our Story</h1>
        <p className="text-lg text-stone-600 max-w-3xl mx-auto leading-relaxed">
          Rooted in India&apos;s rich craft traditions and shaped by generations of artisans, Urban Sakhi creates thoughtfully designed pieces for the modern Indian woman. From timeless techniques to contemporary expressions, every creation blends culture, craftsmanship, and confidence.
        </p>
      </section>

      <section className="py-24 bg-soft-tan">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-square">
            <Image 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGzlkNpDIjw67lL-JTYSKPygXqSimqPaOAv1Z8ggJa3LAQaLLne6EaIcta3jXJt1LMKm4mnDP87KX7vdwMnLv2BQcnXYuFTWSUmDHX4eFgyUp8ePJE-rEtX3PBet_1NK9F-qnWvAYxKY9WxEYxrWzSUhq1h0Zo9XHDHCfq4JLa4wPOcmQqUTIEYx2MAve-7ee70QNV-8wVR2Ykt7nqWIDdV-Y0nfJwlsMfiqiGZAAd6qWwupnbLo8fO38ddIBzKq12_NWUdPOeIS0"
              alt="Artisan Crafting"
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h2 className="text-sm uppercase tracking-[0.4em] text-primary font-bold mb-4">The Meaning</h2>
            <h3 className="text-4xl font-display italic mb-6">Urban Sakhi</h3>
            <p className="text-stone-600 leading-relaxed mb-6">
              Urban Sakhi represents the modern Indian woman rooted in tradition yet bold & confident. &quot;Urban&quot; reflects her evolving world and contemporary spirit, while &quot;Sakhi,&quot; meaning a companion, connection, culture and sisterhood.
            </p>
            <p className="text-stone-600 leading-relaxed">
              Together, Urban Sakhi brings the beauty of India&apos;s timeless craftsmanship into everyday modern living where tradition is not preserved in the past but lived with pride in the present.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
