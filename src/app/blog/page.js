import PageHeader from '@/components/PageHeader/PageHeader';

export const metadata = {
  title: 'Blog | Cheesy Layers Pizza',
  description: 'Read the latest news, recipes, and updates from Cheesy Layers Pizza.',
};

export default function BlogPage() {
  return (
    <>
      <PageHeader title="Latest Blog" eyebrow="Stories From Restaurant" />
      <section style={{ minHeight: '40vh', padding: '40px 0' }} />
    </>
  );
}
