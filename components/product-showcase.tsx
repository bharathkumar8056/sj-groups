"use client"

import Link from "next/link"
import { Card } from "@/components/ui/card"

export default function ProductShowcase() {
  const products = [
    { name: "Bamboo Salt 3x Roasted", category: "Salt", link: "/products/bamboo-salt-3x", image: "/assets/bamboo-salt-3x.jpg" },
    { name: "Bamboo Salt 4x Roasted", category: "Salt", link: "/products/bamboo-salt-4x", image: "/assets/bamboo-salt-4x.jpg" },
    { name: "Bamboo Salt 5x Roasted", category: "Salt", link: "/products/bamboo-salt-5x", image: "/assets/bamboo-salt-5x.jpg" },
    { name: "Bamboo Salt 6x Roasted", category: "Salt", link: "/products/bamboo-salt-6x", image: "/assets/bamboo-salt-6x.jpg" },
    { name: "Bamboo Salt 7x Roasted", category: "Salt", link: "/products/bamboo-salt-7x", image: "/assets/bamboo-salt-7x.jpg" },
    { name: "Bamboo Salt 8x Roasted", category: "Salt", link: "/products/bamboo-salt-8x", image: "/assets/bamboo-salt-8x.jpg" },
    { name: "Bamboo Salt 9x Roasted", category: "Salt", link: "/products/bamboo-salt-9x", image: "/assets/bamboo-salt-9x.jpg" },
    { name: "Bamboo Stone 3x Roasted", category: "Stone", link: "/products/bamboo-stone-3x", image: "/assets/bamboo-stone-3x.png" },
    { name: "Bamboo Stone 4x Roasted", category: "Stone", link: "/products/bamboo-stone-4x", image: "/assets/bamboo-stone-4x.jpg" },
    { name: "Bamboo Stone 5x Roasted", category: "Stone", link: "/products/bamboo-stone-5x", image: "/assets/bamboo-stone-5x.jpeg" },
    { name: "Bamboo Stone 6x Roasted", category: "Stone", link: "/products/bamboo-stone-6x", image: "/assets/bamboo-stone-6x-roasted.jpg" },
    { name: "Bamboo Stone 7x Roasted", category: "Stone", link: "/products/bamboo-stone-7x", image: "/assets/bamboo-stone-7x.jpeg" },
    { name: "Bamboo Stone 8x Roasted", category: "Stone", link: "/products/bamboo-stone-8x", image: "/assets/bamboo-stone-8x.jpg" },
    { name: "Bamboo Stone 9x Roasted", category: "Stone", link: "/products/bamboo-stone-9x", image: "/assets/bamboo-stone-9x.jpg" },
  ]

  return (
    <section className="py-16 md:py-24 bg-background-light">
      <div className="container-custom">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4">
            <div className="line-accent"></div>
          </div>
          <h2 className="section-title">Our Premium Product Range</h2>
          <p className="section-subtitle">
            Expertly crafted bamboo salt and stone products with multiple roasting levels for diverse applications
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <Link key={product.name} href={product.link}>
              <Card className="card-premium p-6 h-full flex flex-col items-center justify-center text-center cursor-pointer group">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-40 h-40 object-cover rounded-lg mb-4 group-hover:shadow-lg transition-shadow"
                />
                <h3 className="font-serif font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {product.name}
                </h3>
                <p className="text-sm text-muted-foreground">{product.category}</p>
                <div className="mt-6 text-primary font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  View Details →
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
