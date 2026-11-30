import { useEffect, useState } from 'react';
import { ClipboardList } from 'lucide-react';

export default function FloatingOrder({ onOrder }: { onOrder: () => void }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      onClick={onOrder}
      aria-label="Оформить заказ"
      className={`fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-royal-800 px-5 py-3.5 text-sm font-semibold text-cream shadow-deep transition-all duration-300 hover:bg-royal-900 lg:hidden ${
        show ? 'translate-y-0 opacity-100' : 'translate-y-24 opacity-0'
      }`}
    >
      <ClipboardList className="h-5 w-5" />
      Заказать
    </button>
  );
}
