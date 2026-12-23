import CustomizeTripForm from '@/components/CustomizeTripForm';

export const metadata = {
  title: 'Personaliza tu viaje | Fraxplorer Peru',
  description:
    'Cuéntanos destinos, fechas y viajeros. FraXplorer te arma una propuesta a medida y te responde por WhatsApp desde Cusco.',
};

export default function PersonalizaTuViajePage() {
  return (
    <section className="bg-[#fafafa] px-4 pb-20 pt-32 md:pb-24 md:pt-40">
      <CustomizeTripForm />
    </section>
  );
}
