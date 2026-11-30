import { ArrowRight, Sparkles, Check } from 'lucide-react';
import { services } from '@/lib/site';

export default function Services({ onOrderService }: { onOrderService: (service: string) => void }) {
  return (
    <section id="services" className="py-20 sm:py-28">
      <div className="container-x">
        <div className="reveal max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-500">
            Наши услуги
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold text-royal-900 sm:text-4xl">
            Всё, что нужно для фото, документов и печати
          </h2>
          <p className="mt-4 text-lg text-ink-500">
            Основное направление — фотографии на документы. Дополнительно выполняем
            копирование, печать, ламинирование и брошюрирование.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service, i) => {
            const featured = service.featured;
            return (
              <article
                key={service.id}
                id={service.id}
                className={`reveal group flex flex-col overflow-hidden rounded-3xl bg-white shadow-soft ring-1 ring-ink-100 transition-all duration-500 hover:shadow-card hover:-translate-y-1 ${
                  featured ? 'md:col-span-2 xl:col-span-2' : 'xl:col-span-1'
                }`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className={`relative overflow-hidden ${featured ? 'h-72 sm:h-80' : 'h-52'}`}>
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-royal-900/70 via-royal-900/10 to-transparent" />
                  {featured && (
                    <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-gold-400 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-royal-900">
                      <Sparkles className="h-3.5 w-3.5" />
                      Основное направление
                    </span>
                  )}
                  <h3 className="absolute bottom-5 left-5 right-5 font-display text-2xl font-semibold text-cream sm:text-3xl">
                    {service.title}
                  </h3>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  {service.note && (
                    <p className="mb-4 rounded-xl bg-royal-50 px-4 py-3 text-sm text-royal-700">
                      {service.note}
                    </p>
                  )}
                  <ul className="flex-1 space-y-2.5">
                    {service.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-ink-600">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-royal-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => onOrderService(service.title)}
                    className={`mt-6 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-300 ${
                      featured
                        ? 'bg-royal-800 text-cream hover:bg-royal-900 hover:shadow-deep'
                        : 'border border-royal-200 text-royal-800 hover:bg-royal-50 hover:border-royal-400'
                    }`}
                  >
                    {service.cta}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
