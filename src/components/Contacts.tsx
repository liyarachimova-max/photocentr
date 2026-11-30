import { Phone, MessageCircle, Send, Mail, MapPin, Clock } from 'lucide-react';
import { site } from '@/lib/site';

export default function Contacts() {
  return (
    <section id="contacts" className="py-20 sm:py-28">
      <div className="container-x">
        <div className="reveal max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-500">
            Контакты
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold text-royal-900 sm:text-4xl">
            Мы всегда рядом
          </h2>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          {/* Info */}
          <div className="reveal space-y-5">
            <ContactRow icon={MapPin} label="Адрес" value={site.address} sub={site.addressNote} href={site.addressHref} />
            <ContactRow icon={Phone} label="Телефон" value={site.phone} sub={site.phone2} href={`tel:${site.phoneHref}`} />
            <ContactRow icon={Mail} label="Почта" value={site.email} href={`mailto:${site.email}`} />
            <ContactRow icon={Clock} label="График работы" value={site.hours} />

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={`tel:${site.phoneHref}`}
                className="inline-flex items-center gap-2 rounded-full bg-royal-800 px-6 py-3 text-sm font-semibold text-cream shadow-soft transition-all hover:bg-royal-900 hover:-translate-y-0.5"
              >
                <Phone className="h-4 w-4" />
                Позвонить
              </a>
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-6 py-3 text-sm font-semibold text-green-700 transition-all hover:bg-green-100 hover:-translate-y-0.5"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
              <a
                href={site.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-royal-200 bg-royal-50 px-6 py-3 text-sm font-semibold text-royal-700 transition-all hover:bg-royal-100 hover:-translate-y-0.5"
              >
                <Send className="h-4 w-4" />
                Telegram
              </a>
            </div>
          </div>

          {/* Map */}
          <div className="reveal overflow-hidden rounded-3xl shadow-card ring-1 ring-ink-100" style={{ transitionDelay: '100ms' }}>
            <iframe
              title="Карта — фотоцентр в Москве"
              src={site.mapEmbed}
              className="h-80 w-full lg:h-full lg:min-h-[24rem]"
              loading="lazy"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  sub,
  href,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  sub?: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-soft ring-1 ring-ink-100 transition-all hover:shadow-card">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-royal-50 text-royal-700 ring-1 ring-royal-100">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <p className="text-xs font-medium uppercase tracking-wider text-ink-400">{label}</p>
        <p className="mt-0.5 text-base text-ink-800">{value}</p>
        {sub && href && label === 'Телефон' ? (
          <a href={`tel:${site.phone2Href}`} className="mt-0.5 block text-base text-ink-800 hover:text-royal-700">{sub}</a>
        ) : sub ? (
          <p className="mt-0.5 text-sm text-ink-400">{sub}</p>
        ) : null}
      </div>
    </div>
  );

  if (href) {
    return (
      <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="block">
        {content}
      </a>
    );
  }
  return content;
}
