import { ArrowRight, Printer, Info } from 'lucide-react';
import { polygraphy } from '@/lib/site';

export default function Polygraphy({ onOrder }: { onOrder: () => void }) {
  return (
    <section id="polygraphy" className="relative overflow-hidden bg-royal-900 py-20 text-cream sm:py-28">
      <div className="pointer-events-none absolute inset-0 -z-0 opacity-20">
        <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-royal-500 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-gold-400 blur-3xl" />
      </div>

      <div className="container-x relative">
        <div className="reveal grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          {/* Image */}
          <div className="order-2 lg:order-1">
            <div className="relative overflow-hidden rounded-3xl shadow-deep ring-1 ring-white/10">
              <img
                src="https://images.pexels.com/photos/8066713/pexels-photo-8066713.png?auto=compress&cs=tinysrgb&h=900&w=1200"
                alt="Полиграфическая продукция — визитки и листовки"
                className="h-[24rem] w-full object-cover sm:h-[30rem]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-royal-900/60 to-transparent" />
            </div>
          </div>

          {/* Copy + list */}
          <div className="order-1 lg:order-2">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
              Полиграфия
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
              Ваши идеи — в качественном исполнении
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-cream/75">
              От визитки до индивидуального подарка. Принимаем заказы на изготовление
              полиграфической и сувенирной продукции через профессиональные типографии-партнёры.
            </p>

            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
              <p className="text-sm text-cream/70">
                Сложная полиграфия выполняется через партнёрские типографии. Мы принимаем
                заказ, согласуем детали и контролируем результат.
              </p>
            </div>

            <ul className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {polygraphy.map((item) => (
                <li key={item.title} className="flex items-center gap-2.5 text-sm text-cream/85">
                  <Printer className="h-4 w-4 shrink-0 text-gold-400" />
                  {item.title}
                </li>
              ))}
            </ul>

            <button
              onClick={onOrder}
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-gold-400 px-7 py-3.5 text-base font-semibold text-royal-900 transition-all duration-300 hover:bg-gold-300 hover:shadow-deep hover:-translate-y-0.5"
            >
              Рассчитать стоимость
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
