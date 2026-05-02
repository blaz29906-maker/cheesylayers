import PageHeader from '@/components/PageHeader/PageHeader';

export const metadata = {
  title: 'Our Story | Cheesy Layers Pizza',
  description: 'Learn about the history and passion behind Cheesy Layers Pizza.',
};

export default function StoryPage() {
  return (
    <>
      <PageHeader title="Our Story" eyebrow="Restaurant Success" />
      <section style={{ minHeight: '40vh', padding: '40px 0' }} />
    </>
  );
}
