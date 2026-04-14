"use client";

import React from "react";
import { ProductCard } from "./ProductCard";

const products = [
  {
    id: "1",
    name: "Meteorite Petit Ring",
    price: 95,
    category: "Rings",
    image: "/rings.png",
    hoverImage: "/necklaces.png", 
  },
  {
    id: "2",
    name: "Eclat Dangling Earrings",
    price: 155,
    category: "Earrings",
    image: "/earrings.png",
    hoverImage: "/bracelets.png",
  },
  {
    id: "3",
    name: "Celestial Pendant Necklace",
    price: 210,
    category: "Necklaces",
    image: "/necklaces.png",
    hoverImage: "/rings.png",
  },
  {
    id: "4",
    name: "Golden Weaver Bracelet",
    price: 130,
    category: "Bracelets",
    image: "/bracelets.png",
    hoverImage: "/earrings.png",
  },
];

export const ProductCarousel = () => {
  return (
    <div className="flex overflow-x-auto pb-10 -mx-6 px-6 md:mx-0 md:px-0 md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 scrollbar-hide snap-x">
      {products.map((product) => (
        <div key={product.id} className="min-w-[280px] md:min-w-0 snap-center">
          <ProductCard {...product} />
        </div>
      ))}
    </div>
  );
};
