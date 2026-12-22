import PostGrid from '@/components/app/PostGrid';
import PageIntroClient from '@/components/app/PageIntroClient';
import Footer from '@/components/app/Footer';
import { posts } from '@/content/posts';

export const metadata = {
  title: 'Writing',
  description: 'Case studies, blogs & opinions — notes from building Intactic, Ongko and Ainangon.',
};

export default function WritingPage() {
  return (
    <main>
      <PageIntroClient
        label={`(${posts.length} pieces)`}
        title="Writings"
        subtitle="Case studies, Blogs & Opinions — notes from the work, the research and the road between them."
      />
      <section className="section container">
        <PostGrid />
      </section>
      <Footer />
    </main>
  );
}
