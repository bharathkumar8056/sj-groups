import Hero from "@/components/hero"
import ProductShowcase from "@/components/product-showcase"
import BambooSaltInfo from "@/components/bamboo-salt-info"
import BambooStoneInfo from "@/components/bamboo-stone-info"
import BenefitsSection from "@/components/benefits-section"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export const metadata = {
  title: "Premium Bamboo Salt & Stone - SJ GROUPS",
  description: "Discover premium bamboo salt and bamboo stone products, 1-9x roasted from Viluppuram, Tamil Nadu",
}

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Hero />

      {/* Product Showcase */}
      <ProductShowcase />

      {/* Bamboo Salt Information */}
      <BambooSaltInfo />

      {/* Bamboo Stone Information */}
      <BambooStoneInfo />

      {/* Benefits & Uses */}
      <BenefitsSection />

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-primary/8 to-secondary-light/8 border-y border-border">
        <div className="container-custom text-center">
          <h2 className="section-title">Ready to Experience Premium Quality?</h2>
          <p className="section-subtitle">
            Browse our complete range of bamboo salt and stone products, expertly roasted to perfection.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products">
              <Button size="lg" className="bg-primary text-white hover:bg-primary/90">
                Shop Products
              </Button>
            </Link>
            <a href="https://wa.me/919092233456?text=Hi%20SJ%20GROUPS%2C%20I%20would%20like%20to%20get%20a%20quote">
              <Button size="lg" variant="outline">
                Get Quote via WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
