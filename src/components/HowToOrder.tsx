import { ClipboardList, Send, PhoneCall, PackageCheck } from 'lucide-react';

const steps = [
  {
    icon: ClipboardList,
    title: 'Выберите услугу',
    desc: 'Фото на документы, печать, копирование, ламинирование или полиграфия.',
  },
  {
    icon: Send,
    title: 'Оставьте заявку',
    desc: 'Заполните форму на сайте и прикрепите файлы, если нужно.',
  },
  {
    icon: PhoneCall,
    title: 'Согласуем стоимость',
    desc: 'Свяжемся с вами, уточним детали и подтвердим цену заказа.',
  },
  {
    icon: PackageCheck,
    title: 'Получите заказ',
    desc: 'Заберите самостоятельно или оформите доставку по Москве.',
  },
];

export default function HowToOrder() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-x">
        <div className="reveal max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-500">
            Как сделать заказ
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold text-royal-900 sm:text-4xl">
            Четыре простых шага
          </h2>
        </div>

        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="reveal group relative rounded-3xl bg-white p-7 shadow-soft ring-1 ring-ink-100 transition-all duration-500 hover:shadow-card hover:-translate-y-1"
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <span className="absolute right-6 top-5 font-display text-5xl font-semibold text-royal-50 transition-colors group-hover:text-gold-100">
                {i + 1}
              </span>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-royal-800 text-cream shadow-soft">
                <step.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold text-royal-900">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{step.desc}</p>
              {i < steps.length - 1 && (
                <span className="absolute -right-3 top-1/2 hidden h-px w-6 bg-gold-300 lg:block" />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
