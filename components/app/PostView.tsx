'use client';
/** PostView — article body: header, hero image, prose, next piece CTA. */
import Image from 'next/image';
import PageIntro from '@/components/app/PageIntro';
import Reveal from '@/components/app/Reveal';
import Footer from '@/components/app/Footer';
import { ArrowIcon } from '@/components/icons';
import { posts, type Post } from '@/content/posts';
import PostFigure from '@/components/app/PostFigure';

export default function PostView({ post }: { post: Post }) {
  const idx = posts.findIndex((p) => p.slug === post.slug);
  const next = posts[(idx + 1) % posts.length];

  return (
    <main>
      <PageIntro>
        <section className="container page-header">
          <p className="h5-label">
            {post.category} · Writing
          </p>
          <h1>{post.title}</h1>
        </section>
      </PageIntro>

      <article className="container">
        <div className="case-image" data-reveal="fade">
          <Image
            src={post.image}
            alt=""
            width={1200}
            height={686}
            priority
            sizes="100vw"
          />
        </div>

        <div style={{ maxWidth: '44em', marginInline: 'auto', paddingBlock: 'clamp(3em, 9vh, 6em)' }}>
          <Reveal>
            <p className="p-big" data-reveal="words">
              {post.excerpt}
            </p>
            {post.body.map((section, i) => (
              <section key={i} style={{ marginTop: '2.4em' }}>
                {section.heading && (
                  <h2 className="h4" style={{ marginBottom: '0.6em' }}>
                    {section.heading}
                  </h2>
                )}
                {section.paragraphs.map((p, j) => (
                  <p key={j} data-reveal="words" style={{ marginTop: j ? '1.2em' : 0 }}>
                    {p}
                  </p>
                ))}
                {section.image && (
                  <figure className="post-inline" data-reveal="fade">
                    <Image
                      src={section.image.src}
                      alt=""
                      width={1200}
                      height={640}
                      sizes="(max-width: 840px) 100vw, 44em"
                    />
                    <figcaption className="post-figure__caption">
                      {section.image.caption}
                    </figcaption>
                  </figure>
                )}
                {section.figure && <PostFigure figure={section.figure} />}
              </section>
            ))}
          </Reveal>
        </div>
      </article>

      <a href={`/writing/${next.slug}`} className="case-next" data-transition-label={next.title}>
        <p className="h5-label case-next__label">(Next piece)</p>
        <p className="case-next__title">
          {next.title}
          <ArrowIcon />
        </p>
        <span className="case-next__img">
          <Image src={next.image} alt="" width={1200} height={686} sizes="16vw" />
        </span>
      </a>

      <Footer />
    </main>
  );
}
