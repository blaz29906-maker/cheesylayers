import PageHeader from '@/components/PageHeader/PageHeader';

export const metadata = {
  title: 'Our Chefs | Cheesy Layers Pizza',
  description: 'Meet the culinary team behind Cheesy Layers Pizza.',
};

export default function ChefsPage() {
  return (
    <>
      <PageHeader title="Best Chef" eyebrow="Meet Professionals" />
      <section style={{ minHeight: '40vh', padding: '40px 0' }} />
    </>
  );
}
