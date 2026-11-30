import { useRef, useState } from 'react';
import { Upload, X, CheckCircle2, Loader2, Send, FileText, ShieldCheck } from 'lucide-react';
import { supabase, ORDER_STORAGE_BUCKET } from '@/lib/supabase';
import { serviceSelectOptions, site } from '@/lib/site';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const DELIVERY_OPTIONS = ['Самовывоз', 'Доставка по Москве'] as const;
const MAX_FILES = 8;
const MAX_FILE_SIZE = 15 * 1024 * 1024; // 15 MB

export default function OrderForm({
  selectedService,
  setSelectedService,
}: {
  selectedService: string;
  setSelectedService: (s: string) => void;
}) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [quantity, setQuantity] = useState('');
  const [sizeFormat, setSizeFormat] = useState('');
  const [description, setDescription] = useState('');
  const [delivery, setDelivery] = useState<(typeof DELIVERY_OPTIONS)[number]>('Самовывоз');
  const [address, setAddress] = useState('');
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState(''); // must stay empty
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  const errors = {
    name: name.trim() ? '' : 'Укажите имя',
    phone: phone.trim() ? '' : 'Укажите телефон',
    delivery:
      delivery === 'Доставка по Москве' && !address.trim()
        ? 'Укажите адрес доставки'
        : '',
    consent: consent ? '' : 'Необходимо согласие на обработку данных',
  };

  const hasErrors = Object.values(errors).some(Boolean);

  const onFilesChosen = (list: FileList | null) => {
    if (!list) return;
    setFileError('');
    const incoming = Array.from(list);
    const tooBig = incoming.filter((f) => f.size > MAX_FILE_SIZE);
    if (tooBig.length) {
      setFileError(`Файл «${tooBig[0].name}» превышает 15 МБ`);
      return;
    }
    const merged = [...files, ...incoming].slice(0, MAX_FILES);
    setFiles(merged);
  };

  const removeFile = (idx: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== idx));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, phone: true, delivery: true, consent: true });

    // Honeypot: a real user never fills this hidden field
    if (honeypot) {
      setStatus('success'); // silently pretend success to bots
      return;
    }

    if (hasErrors) return;

    setStatus('submitting');
    setErrorMsg('');

    try {
      // 1. Upload files (if any) to storage
      const fileUrls: string[] = [];
      for (const file of files) {
        const ext = file.name.split('.').pop() || 'bin';
        const path = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}.${ext}`;
        const { error: upErr } = await supabase.storage
          .from(ORDER_STORAGE_BUCKET)
          .upload(path, file, { upsert: false });
        if (upErr) throw new Error(`Не удалось загрузить файл «${file.name}»`);
        const { data: pub } = supabase.storage
          .from(ORDER_STORAGE_BUCKET)
          .getPublicUrl(path);
        if (pub?.publicUrl) fileUrls.push(pub.publicUrl);
      }

      // 2. Insert order row
      const { error: insertErr } = await supabase.from('orders').insert({
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim() || null,
        service: selectedService,
        quantity: quantity.trim() || null,
        size_format: sizeFormat.trim() || null,
        description: description.trim() || null,
        delivery_method: delivery,
        delivery_address: delivery === 'Доставка по Москве' ? address.trim() : null,
        file_urls: fileUrls,
        consent: true,
        spam_token: honeypot || null,
      });

      if (insertErr) throw insertErr;

      setStatus('success');
    } catch (err) {
      setStatus('error');
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Не удалось отправить заказ. Попробуйте ещё раз или позвоните нам.'
      );
    }
  };

  const reset = () => {
    setName('');
    setPhone('');
    setEmail('');
    setQuantity('');
    setSizeFormat('');
    setDescription('');
    setDelivery('Самовывоз');
    setAddress('');
    setConsent(false);
    setHoneypot('');
    setFiles([]);
    setFileError('');
    setStatus('idle');
    setTouched({});
  };

  if (status === 'success') {
    return (
      <section id="order" className="py-20 sm:py-28">
        <div className="container-x max-w-3xl">
          <div className="reveal is-visible rounded-3xl bg-white p-8 text-center shadow-card ring-1 ring-ink-100 sm:p-12">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-600">
              <CheckCircle2 className="h-8 w-8" />
            </span>
            <h2 className="mt-6 font-display text-3xl font-semibold text-royal-900">
              Заявка отправлена
            </h2>
            <p className="mt-3 text-lg text-ink-600">
              Спасибо! Мы получили ваш заказ и свяжемся с вами в ближайшее время для
              уточнения деталей и согласования стоимости.
            </p>
            <button
              onClick={reset}
              className="mt-8 rounded-full border border-royal-200 px-6 py-3 text-sm font-semibold text-royal-800 transition-colors hover:bg-royal-50"
            >
              Оформить ещё один заказ
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="order" className="py-20 sm:py-28">
      <div className="container-x max-w-3xl">
        <div className="reveal max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-500">
            Онлайн-заказ
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold text-royal-900 sm:text-4xl">
            Оформите заказ онлайн
          </h2>
          <p className="mt-4 text-lg text-ink-500">
            Расскажите, что вам нужно, и мы свяжемся с вами для уточнения деталей.
          </p>
        </div>

        <form
          onSubmit={submit}
          className="reveal mt-10 rounded-3xl bg-white p-6 shadow-card ring-1 ring-ink-100 sm:p-10"
          style={{ transitionDelay: '80ms' }}
          noValidate
        >
          {/* Honeypot — visually hidden, real users won't fill it */}
          <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label>
              Не заполняйте
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </label>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Имя" required error={touched.name ? errors.name : ''}>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                className={inputCls(touched.name ? errors.name : '')}
                placeholder="Как к вам обращаться"
              />
            </Field>

            <Field label="Телефон" required error={touched.phone ? errors.phone : ''}>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
                className={inputCls(touched.phone ? errors.phone : '')}
                placeholder="+7 (___) ___-__-__"
              />
            </Field>

            <Field label="Электронная почта" hint="необязательно">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputCls('')}
                placeholder="you@example.com"
              />
            </Field>

            <Field label="Услуга" required>
              <select
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className={inputCls('')}
              >
                {serviceSelectOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Количество" hint="необязательно">
              <input
                type="text"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className={inputCls('')}
                placeholder="например, 10 шт"
              />
            </Field>

            <Field label="Размер или формат" hint="необязательно">
              <input
                type="text"
                value={sizeFormat}
                onChange={(e) => setSizeFormat(e.target.value)}
                className={inputCls('')}
                placeholder="например, 3×4, A4"
              />
            </Field>
          </div>

          <div className="mt-5">
            <Field label="Описание заказа" hint="необязательно">
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                className={inputCls('') + ' resize-none'}
                placeholder="Опишите, что нужно сделать"
              />
            </Field>
          </div>

          {/* File upload */}
          <div className="mt-5">
            <span className="mb-1.5 block text-sm font-medium text-ink-700">
              Фотографии и документы
              <span className="ml-2 text-xs font-normal text-ink-400">
                до {MAX_FILES} файлов, каждый до 15 МБ
              </span>
            </span>
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                onFilesChosen(e.dataTransfer.files);
              }}
              className="rounded-2xl border-2 border-dashed border-ink-200 bg-ink-50/40 px-4 py-6 text-center transition-colors hover:border-royal-300 hover:bg-royal-50/40"
            >
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/*,.pdf,.doc,.docx"
                className="hidden"
                onChange={(e) => onFilesChosen(e.target.files)}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 text-sm font-medium text-royal-700"
              >
                <Upload className="h-4 w-4" />
                Выбрать файлы
              </button>
              <p className="mt-1 text-xs text-ink-400">или перетащите их сюда</p>
            </div>

            {fileError && <p className="mt-2 text-xs text-red-600">{fileError}</p>}

            {files.length > 0 && (
              <ul className="mt-3 space-y-2">
                {files.map((f, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 rounded-xl bg-ink-50 px-3 py-2"
                  >
                    <FileText className="h-4 w-4 shrink-0 text-royal-600" />
                    <span className="flex-1 truncate text-sm text-ink-700">{f.name}</span>
                    <span className="text-xs text-ink-400">
                      {(f.size / 1024 / 1024).toFixed(1)} МБ
                    </span>
                    <button
                      type="button"
                      onClick={() => removeFile(i)}
                      className="text-ink-400 hover:text-red-600"
                      aria-label="Удалить файл"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Delivery */}
          <div className="mt-5">
            <span className="mb-1.5 block text-sm font-medium text-ink-700">Способ получения</span>
            <div className="grid gap-3 sm:grid-cols-2">
              {DELIVERY_OPTIONS.map((opt) => (
                <label
                  key={opt}
                  className={`flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3.5 transition-all ${
                    delivery === opt
                      ? 'border-royal-500 bg-royal-50 ring-1 ring-royal-200'
                      : 'border-ink-200 hover:border-royal-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="delivery"
                    value={opt}
                    checked={delivery === opt}
                    onChange={() => setDelivery(opt)}
                    className="h-4 w-4 accent-royal-700"
                  />
                  <span className="text-sm font-medium text-ink-700">{opt}</span>
                </label>
              ))}
            </div>
          </div>

          {delivery === 'Доставка по Москве' && (
            <div className="mt-4 animate-fade-in">
              <Field label="Адрес доставки" required error={touched.delivery ? errors.delivery : ''}>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  onBlur={() => setTouched((t) => ({ ...t, delivery: true }))}
                  className={inputCls(touched.delivery ? errors.delivery : '')}
                  placeholder="Улица, дом, квартира"
                />
              </Field>
            </div>
          )}

          {/* Consent */}
          <label className="mt-6 flex items-start gap-3">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-royal-700"
            />
            <span className="text-sm leading-relaxed text-ink-500">
              Я согласен на обработку персональных данных и принимаю{' '}
              <a href={site.privacyUrl} className="font-medium text-royal-700 underline underline-offset-2">
                политику конфиденциальности
              </a>
              .
            </span>
          </label>
          {touched.consent && errors.consent && (
            <p className="mt-1.5 text-xs text-red-600">{errors.consent}</p>
          )}

          {/* Error banner */}
          {status === 'error' && (
            <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {errorMsg}
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-royal-800 px-7 py-4 text-base font-semibold text-cream shadow-soft transition-all duration-300 hover:bg-royal-900 hover:shadow-deep disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
          >
            {status === 'submitting' ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Отправляем…
              </>
            ) : (
              <>
                <Send className="h-5 w-5" />
                Отправить заказ
              </>
            )}
          </button>

          <p className="mt-4 flex items-center gap-1.5 text-xs text-ink-400">
            <ShieldCheck className="h-3.5 w-3.5" />
            Заявка сохраняется напрямую и обрабатывается нашими специалистами.
          </p>
        </form>
      </div>
    </section>
  );
}

function Field({
  label,
  required,
  hint,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink-700">
        {label}
        {required && <span className="text-gold-500"> *</span>}
        {hint && <span className="ml-2 text-xs font-normal text-ink-400">{hint}</span>}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
}

function inputCls(error: string) {
  return `w-full rounded-xl border bg-cream/50 px-4 py-3 text-sm text-ink-800 placeholder-ink-300 transition-colors focus:outline-none focus:ring-2 focus:ring-royal-300 ${
    error ? 'border-red-300 focus:border-red-400' : 'border-ink-200 focus:border-royal-400'
  }`;
}
