import { useState } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Polygraphy from '@/components/Polygraphy';
import HowToOrder from '@/components/HowToOrder';
import Delivery from '@/components/Delivery';
import OrderForm from '@/components/OrderForm';
import Contacts from '@/components/Contacts';
import Footer from '@/components/Footer';
import FloatingOrder from '@/components/FloatingOrder';
import { useReveal } from '@/lib/useReveal';

export default function App() {
  useReveal();
  const [selectedService, setSelectedService] = useState('Фото на документы');

  const goToOrder = () => {
    document.querySelector('#order')?.scrollIntoView({ behavior: 'smooth' });
  };

  const goToServices = () => {
    document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
  };

  const orderService = (service: string) => {
    setSelectedService(service);
    goToOrder();
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Header onOrder={goToOrder} />

      <main>
        <Hero onOrder={goToOrder} onServices={goToServices} />
        <Services onOrderService={orderService} />
        <Polygraphy onOrder={() => orderService('Другая полиграфия')} />
        <HowToOrder />
        <Delivery onOrder={() => orderService('Индивидуальный заказ')} />
        <OrderForm selectedService={selectedService} setSelectedService={setSelectedService} />
        <Contacts />
      </main>

      <Footer onOrder={goToOrder} />
      <FloatingOrder onOrder={goToOrder} />
    </div>
  );
}
