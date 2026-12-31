import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { categories } from "../../data/products";
import { SmartImage } from "../ui/SmartImage";

export function CategoryGrid() {
  return (
    <section aria-labelledby="categories-heading" className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-widest text-brand uppercase">Departamentos</p>
            <h2 id="categories-heading" className="mt-1 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              Escolha por onde começar
            </h2>
          </div>
          <Link
            to="/catalogo"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-hover"
          >
            Ver catálogo completo
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/catalogo?categoria=${category.id}`}
              className="group relative block overflow-hidden rounded-2xl border border-line bg-white shadow-card transition duration-200 hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-card-hover focus-visible:outline-2 focus-visible:outline-brand"
            >
              <SmartImage
                src={category.image}
                alt={category.imageAlt}
                aspectClassName="aspect-[4/3]"
                className="[&_img]:transition-transform [&_img]:duration-500 group-hover:[&_img]:scale-[1.04]"
                sizes="(max-width: 640px) 100vw, 33vw"
              />
              <div className="flex items-center justify-between gap-3 bg-white px-5 py-4">
                <div>
                  <h3 className="text-base font-bold text-ink group-hover:text-brand">
                    {category.name}
                  </h3>
                  <p className="mt-0.5 line-clamp-1 text-xs text-muted">{category.description}</p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface text-ink transition group-hover:bg-brand group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
