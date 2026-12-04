import { SITE } from '../data/site.mjs';
import { ARTICLES } from '../data/articles.mjs';
import {
  renderLayout,
  escapeHtml,
  absoluteUrl,
  buildFaqSchema,
} from '../components/layout.mjs';

export function renderArticlePage(article) {
  const sectionsHtml = article.sections
    .map((sec) => {
      const paragraphsHtml = (sec.paragraphs || [])
        .map((p) => `<p>${escapeHtml(p)}</p>`)
        .join('');
      const listHtml = (sec.list || []).length
        ? `<ul class="check-list">${sec.list.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`
        : '';
      return `
        <section class="article-section">
          <h2>${escapeHtml(sec.heading)}</h2>
          ${paragraphsHtml}
          ${listHtml}
        </section>
      `;
    })
    .join('');

  const faqHtml = (article.faqs || [])
    .map(
      (item) => `
      <details class="faq-item">
        <summary>${escapeHtml(item.question)}</summary>
        <div class="faq-item__body">
          <p>${escapeHtml(item.answer)}</p>
        </div>
      </details>
    `
    )
    .join('');

  const relatedArticles = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);
  const relatedHtml = relatedArticles
    .map(
      (rel) => `
      <article class="card">
        <div>
          <span class="card__tag">${escapeHtml(rel.category)}</span>
          <h3 style="margin-top:8px"><a href="${escapeHtml(rel.href)}">${escapeHtml(rel.title)}</a></h3>
          <p class="card__desc">${escapeHtml(rel.excerpt)}</p>
        </div>
        <a class="card__more" href="${escapeHtml(rel.href)}">Đọc tiếp →</a>
      </article>
    `
    )
    .join('');

  const content = `
    <article class="article-page">
      <header class="hero hero--compact">
        <div class="container hero__grid">
          <div data-hero-step="1">
            <span class="eyebrow">${escapeHtml(article.category)} · ${escapeHtml(article.readTime)}</span>
            <h1>${escapeHtml(article.title)}</h1>
            <p class="article-meta">
              <span>Tác giả: <strong>${escapeHtml(article.author)}</strong></span>
              <span>· Cập nhật: <time datetime="${escapeHtml(article.updatedAt)}">${escapeHtml(article.updatedAt)}</time></span>
            </p>
            <div class="answer-box" role="note" aria-label="Trả lời trực diện">
              <span class="answer-box__label">Tóm tắt nhanh</span>
              <p>${escapeHtml(article.directAnswer)}</p>
            </div>
          </div>
          <figure class="visual-frame visual-frame--float" data-hero-step="2">
            <img
              src="${escapeHtml(article.image)}"
              alt="${escapeHtml(article.imageAlt)}"
              width="640"
              height="400"
              fetchpriority="high"
            >
          </figure>
        </div>
      </header>

      <div class="section">
        <div class="container article-layout">
          <div class="article-body">
            ${sectionsHtml}

            <div class="cta-banner" data-reveal style="margin-top:28px">
              <div class="cta-banner__content">
                <h2>Áp dụng ngay cho website của bạn</h2>
                <p>Xem chi tiết <a href="${escapeHtml(article.targetServiceHref)}">${escapeHtml(article.targetServiceLabel)}</a> hoặc kiểm tra hiện trạng qua Audit AI Visibility.</p>
              </div>
              <div class="btn-group">
                <a class="btn btn--primary" href="/dich-vu-geo/audit-ai-visibility/">Mở Audit AI Visibility</a>
                <a class="btn btn--outline" href="${escapeHtml(article.targetServiceHref)}">Xem dịch vụ</a>
              </div>
            </div>
          </div>

          ${
            faqHtml
              ? `
          <section class="article-faq" aria-labelledby="article-faq-title">
            <h2 id="article-faq-title">Câu hỏi thường gặp</h2>
            <div class="faq-list">${faqHtml}</div>
          </section>
          `
              : ''
          }
        </div>
      </div>

      <section class="section section--tint" aria-labelledby="related-articles-title">
        <div class="container">
          <div class="section__header" data-reveal>
            <div>
              <span class="eyebrow">Bài viết cùng cụm</span>
              <h2 id="related-articles-title">Đọc thêm về GEO</h2>
            </div>
            <a class="card__more" href="/kien-thuc/">Tất cả kiến thức →</a>
          </div>
          <div class="grid-3">
            ${relatedHtml}
          </div>
        </div>
      </section>
    </article>
  `;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    image: absoluteUrl(article.image),
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    inLanguage: 'vi',
    author: {
      '@type': 'Organization',
      name: article.author,
      url: absoluteUrl('/'),
    },
    publisher: {
      '@type': 'Organization',
      name: SITE.brandName,
      url: absoluteUrl('/'),
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': absoluteUrl(article.href),
    },
  };

  return renderLayout({
    title: `${article.title} | ${SITE.brandName}`,
    description: article.excerpt,
    canonicalPath: article.href,
    activePath: '/kien-thuc/',
    head: '<link rel="stylesheet" href="/assets/geo-pages.css"><link rel="stylesheet" href="/assets/geo-motion.css">',
    ogImage: article.image,
    breadcrumbs: [
      { label: 'Trang chủ', href: '/' },
      { label: 'Kiến thức GEO', href: '/kien-thuc/' },
      { label: article.category, href: article.categoryHref },
      { label: article.title, href: article.href },
    ],
    schemas: [articleSchema, ...(article.faqs?.length ? [buildFaqSchema(article.faqs)] : [])],
    content: `<div class="tp gp gx">${content}</div>`,
  });
}
