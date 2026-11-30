import { ArrowRight, FileUp, CalendarCheck, ClipboardCheck, Truck } from 'lucide-react';

const perks = [
  { icon: ClipboardCheck, title: 'Удобное оформление онлайн', desc: 'заказ без визита в точку' },
  { icon: FileUp, title: 'Отправка файлов через сайт', desc: 'фото и документы в форме' },
  { icon: CalendarCheck, title: 'Согласование стоимости заранее', desc: 'без сюрпризов' },
  { icon: Truck, title: 'Доставка готовой продукции', desc: 'по Москве' },
];

export default function Delivery({ onOrder }: { onOrder: () => void }) {
  return (
    <section id="delivery" className="pb-20 sm:pb-28">
      <div className="container-x">
        <div className="reveal grid overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-ink-100 lg:grid-cols-2">
          {/* Image */}
          <div className="relative h-72 overflow-hidden lg:h-auto">
            <img
              src="https://images.pexels.com/photos/6169007/pexels-photo-6169007.jpeg?auto=compress&cs=tinysrgb&h=900&w=1200"
              alt="Доставка заказа по Москве"
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-royal-900/50 to-transparent lg:bg-gradient-to-r" />
          </div>

          {/* Copy */}
          <div className="p-8 sm:p-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-500">
              Доставка по Москве
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold text-royal-900 sm:text-4xl">
              Ваш заказ — с доставкой до двери
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-600">
              Заказывайте печать и полиграфию онлайн, не тратя время на поездку.
              Мы согласуем детали, изготовим продукцию и организуем доставку по Москве.
            </p>

            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {perks.map((p) => (
                <li key={p.title} className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-royal-50 text-royal-700 ring-1 ring-royal-100">
                    <p.icon className="h-5 w-5" />
                  </span>
                  <span className="text-sm leading-snug text-ink-700">
                    <span className="font-medium">{p.title}</span>
                    <br />
                    <span className="text-ink-400">{p.desc}</span>
                  </span>
                </li>
              ))}
            </ul>

            <button
              onClick={onOrder}
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-royal-800 px-7 py-3.5 text-base font-semibold text-cream shadow-soft transition-all duration-300 hover:bg-royal-900 hover:shadow-deep hover:-translate-y-0.5"
            >
              Заказать с доставкой
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
