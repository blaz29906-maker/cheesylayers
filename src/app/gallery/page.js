import PageHeader from '@/components/PageHeader/PageHeader';

export const metadata = {
  title: 'Gallery | Cheesy Layers Pizza',
  description: 'View photos of our delicious pizzas, burgers, and comfort food.',
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader title="Photo Gallery" eyebrow="Luxury Restaurant" />
      <section style={{ minHeight: '40vh', padding: '40px 0' }} />
    </>
  );
}
