import { Camera, Phone, Mail } from 'lucide-react';
import { site } from '@/lib/site';

export default function Footer({ onOrder }: { onOrder: () => void }) {
  return (
    <footer className="bg-royal-900 text-cream/80">
      <div className="container-x py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cream/10 text-cream">
                <Camera className="h-5 w-5" />
              </span>
              <span className="font-display text-lg font-semibold text-cream">{site.brand.name}</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-cream/60">
              Фото на документы, распечатка, печать фотографий и полиграфия в Москве.
              Онлайн-заказы и доставка.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gold-400">Услуги</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href="#services" className="hover:text-cream">Фото на документы</a></li>
              <li><a href="#services" className="hover:text-cream">Копирование и печать</a></li>
              <li><a href="#polygraphy" className="hover:text-cream">Полиграфия</a></li>
              <li><a href="#delivery" className="hover:text-cream">Доставка</a></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gold-400">Контакты</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href={`tel:${site.phoneHref}`} className="flex items-center gap-2 hover:text-cream">
                  <Phone className="h-4 w-4 text-cream/50" /> {site.phone}
                </a>
              </li>
              <li>
                <a href={`tel:${site.phone2Href}`} className="flex items-center gap-2 hover:text-cream">
                  <Phone className="h-4 w-4 text-cream/50" /> {site.phone2}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-cream">
                  <Mail className="h-4 w-4 text-cream/50" /> {site.email}
                </a>
              </li>
              <li className="text-cream/60">{site.address}</li>
              <li className="text-cream/60">{site.hours}</li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gold-400">Заказ</p>
            <p className="mt-4 text-sm text-cream/60">
              Оформите заказ онлайн — мы свяжемся с вами и согласуем детали.
            </p>
            <button
              onClick={onOrder}
              className="mt-4 rounded-full bg-gold-400 px-5 py-2.5 text-sm font-semibold text-royal-900 transition-colors hover:bg-gold-300"
            >
              Оформить заказ
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-cream/10 pt-6 text-xs text-cream/40 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.brand.name}. Все права защищены.</p>
          <a href={site.privacyUrl} className="hover:text-cream/70">Политика конфиденциальности</a>
        </div>
      </div>
    </footer>
  );
}
