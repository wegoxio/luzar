"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Product = {
  id: string;
  title: string;
  countries: string[];
  image: string;
  imagePosition?: string;
};

// Edita este array para cambiar el contenido del carrusel.
// `image` es la fotografía que se abre al seleccionar el producto.
const PRODUCTS: Product[] = [
  {
    id: "harina-soja",
    title: "Harina de soja",
    countries: ["Estados Unidos", "Argentina", "Bolivia", "Paraguay"],
    image: "/products/harina-soja-main.png",
  },
  {
    id: "maiz-amarillo",
    title: "Maíz",
    countries: ["Estados Unidos", "Brasil", "Argentina"],
    image: "/products/maiz-main.png",
  },
  {
    id: "azucar",
    title: "Azúcar",
    countries: ["Brasil", "Colombia"],
    image: "/products/azucar-main.png",
    imagePosition: "center 45%",
  },
  {
    id: "trigo",
    title: "Trigo",
    countries: ["Estados Unidos", "Canadá", "Argentina"],
    image: "/products/trigo-main.png",
  },
  {
    id: "aceite-soja",
    title: "Aceite de soja",
    countries: ["Brasil", "Argentina", "Paraguay"],
    image: "/products/aceite-soja-main.png",
  },
  {
    id: "habas-soja",
    title: "Frijol de soja",
    countries: ["Brasil", "Estados Unidos"],
    image: "/products/frijol-soja-main.png",
  },
  {
    id: "cafe",
    title: "Café",
    countries: ["Colombia", "Brasil"],
    image: "/products/cafe-main.png",
    imagePosition: "58% center",
  },
  {
    id: "maiz-blanco",
    title: "Maíz blanco",
    countries: ["Estados Unidos", "México"],
    image: "/products/maiz-blanco-main.png",
  },
];

export function ProductsSection() {
  // El primer producto viene seleccionado por defecto.
  // `null` = la sección se muestra solo con la lista de productos.
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeProduct = activeIndex === null ? null : PRODUCTS[activeIndex];

  const selectProduct = (index: number) => {
    setActiveIndex((current) => (current === index ? null : index));
  };

  const showPrevious = () => {
    setActiveIndex((current) =>
      current === null ? PRODUCTS.length - 1 : (current - 1 + PRODUCTS.length) % PRODUCTS.length,
    );
  };

  const showNext = () => {
    setActiveIndex((current) => (current === null ? 0 : (current + 1) % PRODUCTS.length));
  };

  const closeDetail = () => {
    setActiveIndex(null);

    if (activeIndex !== null) {
      cardRefs.current[activeIndex]?.focus();
    }
  };

  useEffect(() => {
    if (activeIndex === null) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") {
        return;
      }

      setActiveIndex(null);
      cardRefs.current[activeIndex]?.focus();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex]);

  return (
    <section id="productos" className="scroll-mt-28 bg-[#f2f2f2] py-4 text-[#131d31] sm:py-6 lg:py-8">
      <div className="mx-auto w-[calc(100%-2rem)] max-w-[1500px] overflow-hidden bg-white">
        <div
          className={
            activeProduct
              ? "grid lg:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)]"
              : "grid"
          }
        >
          <div
            id="producto-imagen"
            hidden={!activeProduct}
            className="relative aspect-[4/3] w-full overflow-hidden bg-[#ececec] sm:aspect-[16/7] lg:aspect-[874/786]"
          >
            {activeProduct ? (
              <div key={activeProduct.id} className="product-detail-enter absolute inset-0">
                <Image
                  src={activeProduct.image}
                  alt={activeProduct.title}
                  fill
                  sizes="(min-width: 1024px) 32vw, 100vw"
                  style={{ objectPosition: activeProduct.imagePosition ?? "center" }}
                  className="object-cover"
                />

                <button
                  type="button"
                  onClick={showPrevious}
                  aria-label="Ver producto anterior"
                  className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white/85 backdrop-blur-md transition hover:bg-white/20 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:left-6"
                >
                  <span aria-hidden="true" className="text-[2.4rem] font-extralight leading-none">
                    ‹
                  </span>
                </button>

                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Ver producto siguiente"
                  className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white/85 backdrop-blur-md transition hover:bg-white/20 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-6"
                >
                  <span aria-hidden="true" className="text-[2.4rem] font-extralight leading-none">
                    ›
                  </span>
                </button>

                <button
                  type="button"
                  onClick={closeDetail}
                  aria-label="Cerrar imagen del producto"
                  className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white/85 backdrop-blur-md transition hover:bg-white/20 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-6 sm:top-6"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>

                <div className="absolute inset-x-4 bottom-4 sm:inset-x-6">
                  <div className="inline-flex max-w-full flex-wrap items-center gap-1.5 rounded-[1.65rem] border border-white/20 bg-[linear-gradient(115deg,rgba(104,104,99,0.72),rgba(125,124,118,0.58))] p-2 pl-4 text-white shadow-[0_10px_35px_rgba(0,0,0,0.18),inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-xl backdrop-saturate-150 sm:gap-2 sm:pl-5">
                    <span className="mr-1 whitespace-nowrap text-sm font-semibold uppercase tracking-[0.02em] text-white/90 sm:text-base">
                      {activeProduct.title}
                    </span>
                    {activeProduct.countries.map((country) => (
                      <span
                        key={country}
                        className="whitespace-nowrap rounded-full border border-white/25 bg-white/[0.16] px-3 py-1.5 text-[0.68rem] text-white/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] sm:px-4 sm:text-xs"
                      >
                        {country}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}
          </div>

          <div className="px-6 py-10 sm:px-10 lg:self-center lg:px-12 lg:py-14">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
              <div className="min-w-0">
                <p className="text-[0.64rem] font-semibold uppercase tracking-[0.28em] text-[#98a3b6]">
                  Productos agro y origen
                </p>
                <h2 className="mt-6 text-[clamp(2.35rem,3.3vw,3.7rem)] font-light leading-[1.05] tracking-[-0.035em]">
                  {activeProduct ? activeProduct.title : "Productos"}
                </h2>
              </div>

              {activeProduct ? (
                <div className="flex flex-wrap gap-2 lg:justify-end">
                  {activeProduct.countries.map((country) => (
                    <span
                      key={country}
                      className="rounded-full bg-[#e2e3e5] px-4 py-2 text-xs leading-none text-[#283246]"
                    >
                      {country}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="max-w-[420px] text-[0.95rem] leading-[1.6] text-[#9099a9] lg:text-right">
                  Selecciona un producto para ver su imagen.
                </p>
              )}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {PRODUCTS.map((product, index) => {
                const isActive = index === activeIndex;

                return (
                  <button
                    key={product.id}
                    type="button"
                    ref={(node) => {
                      cardRefs.current[index] = node;
                    }}
                    onClick={() => selectProduct(index)}
                    aria-expanded={isActive}
                    aria-controls="producto-imagen"
                    className={`group flex min-h-[62px] items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left transition ${
                      isActive
                        ? "border-[#075d91] bg-[#075d91] text-white shadow-sm"
                        : "border-[#d7dbe0] bg-white text-[#263149] hover:border-[#8da9bd]"
                    }`}
                  >
                    <span className="min-w-0 text-[0.72rem] font-semibold uppercase tracking-[0.03em]">
                      {product.title}
                    </span>
                    {isActive ? (
                      <span className="shrink-0 text-[0.58rem] font-medium uppercase tracking-[0.12em] text-white/80">
                        Cerrar
                      </span>
                    ) : (
                      <span
                        aria-hidden="true"
                        className="shrink-0 text-[0.95rem] leading-none text-[#b6bec9] transition group-hover:text-[#075d91]"
                      >
                        →
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <p aria-live="polite" className="sr-only">
          {activeProduct
            ? `Mostrando la imagen de ${activeProduct.title}.`
            : "Ningún producto seleccionado."}
        </p>
      </div>
    </section>
  );
}
