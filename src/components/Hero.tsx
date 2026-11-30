import { Zap, Award, MousePointerClick, Truck } from 'lucide-react';

const perks = [
  { icon: Zap, title: 'Быстрое оформление', desc: 'заказа' },
  { icon: Award, title: 'Профессиональное', desc: 'качество печати' },
  { icon: MousePointerClick, title: 'Удобный заказ', desc: 'онлайн' },
  { icon: Truck, title: 'Доставка', desc: 'по Москве' },
];

export default function Hero({
  onOrder,
  onServices,
}: {
  onOrder: () => void;
  onServices: () => void;
}) {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      {/* Background accents */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 -right-24 h-[28rem] w-[28rem] rounded-full bg-royal-100/60 blur-3xl" />
        <div className="absolute top-40 -left-32 h-[24rem] w-[24rem] rounded-full bg-gold-100/40 blur-3xl" />
      </div>

      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        {/* Copy */}
        <div className="reveal">
          <span className="inline-flex items-center gap-2 rounded-full border border-royal-200 bg-white/60 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.16em] text-royal-700">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
            Москва · фотоцентр и копицентр
          </span>

          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.08] text-royal-900 text-balance sm:text-5xl lg:text-[3.4rem]">
            Фото на документы и всё, что связано с печатью
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-600">
            Фото на паспорт и визу, распечатка документов, печать фотографий и полиграфия.
            Поможем воплотить ваши идеи в готовую продукцию.
          </p>

          <p className="mt-3 max-w-xl text-base text-ink-500">
            Работаем для вас в Москве. Принимаем онлайн-заказы и организуем доставку.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <button
              onClick={onOrder}
              className="rounded-full bg-royal-800 px-7 py-3.5 text-base font-semibold text-cream shadow-soft transition-all duration-300 hover:bg-royal-900 hover:shadow-deep hover:-translate-y-0.5"
            >
              Заказать услугу
            </button>
            <button
              onClick={onServices}
              className="rounded-full border border-royal-200 bg-white/70 px-7 py-3.5 text-base font-semibold text-royal-800 transition-all duration-300 hover:border-royal-400 hover:bg-white hover:-translate-y-0.5"
            >
              Все услуги
            </button>
          </div>

          {/* Perks */}
          <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4 sm:gap-x-4">
            {perks.map((p) => (
              <li key={p.title} className="flex flex-col gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-royal-50 text-royal-700 ring-1 ring-royal-100">
                  <p.icon className="h-5 w-5" />
                </span>
                <span className="text-sm font-medium leading-tight text-ink-700">
                  {p.title}
                  <br />
                  <span className="text-ink-400">{p.desc}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Visual */}
        <div className="reveal relative" style={{ transitionDelay: '120ms' }}>
          <div className="relative">
            <div className="overflow-hidden rounded-3xl shadow-deep">
              <img
                src="https://images.pexels.com/photos/30378583/pexels-photo-30378583.jpeg?auto=compress&cs=tinysrgb&h=900&w=1200"
                alt="Небольшая точка фотоцентра — фото на документы и печать"
                className="h-[26rem] w-full object-cover sm:h-[32rem]"
                loading="eager"
              />
            </div>

            {/* Floating card */}
            <div className="absolute -bottom-6 -left-4 w-60 rounded-2xl bg-white/95 p-5 shadow-card backdrop-blur-sm sm:-left-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-100 text-gold-500">
                  <Award className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-royal-900">Соответствие требованиям</p>
                  <p className="text-xs text-ink-400">паспорта · визы · удостоверения</p>
                </div>
              </div>
            </div>

            <div className="absolute -top-5 right-4 rounded-2xl bg-royal-800 px-4 py-3 text-cream shadow-deep sm:right-8">
              <p className="font-display text-2xl font-semibold leading-none">11:00–20:00</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-cream/70">будни</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
