import { SITE } from '../data/site.mjs';
import { ARTICLES } from '../data/articles.mjs';
import { renderLayout, escapeHtml, absoluteUrl, buildFaqSchema } from '../components/layout.mjs';
import { pxHero, pxHead, pxSection, pxFaq, pxCta, PX_ARROW } from '../components/px.mjs';
import { renderArticleCards } from './knowledge.mjs';

const slugify = (s) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const viDate = (iso) => iso.split('-').reverse().join('/');

export function renderArticlePage(article) {
  const sections = article.sections.map((sec) => ({ ...sec, id: slugify(sec.heading) }));
  const hasFaq = (article.faqs || []).length > 0;

  const toc = [
    { id: 'tom-tat', label: 'Tóm tắt nhanh' },
    ...sections.map((s) => ({ id: s.id, label: s.heading })),
    ...(hasFaq ? [{ id: 'cau-hoi', label: 'Câu hỏi thường gặp' }] : []),
  ];

  const body = sections
    .map((sec) => {
      const paragraphs = (sec.paragraphs || []).map((p) => `<p>${escapeHtml(p)}</p>`).join('');
      const list = (sec.list || []).length ? `<ul class="pxart-list">${sec.list.map((i) => `<li>${escapeHtml(i)}</li>`).join('')}</ul>` : '';
      return `<section id="${sec.id}"><h2>${escapeHtml(sec.heading)}</h2>${paragraphs}${list}</section>`;
    })
    .join('');

  const related = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  const meta = `<p class="pxart-meta">
      <span>Biên soạn: <strong>${escapeHtml(article.author)}</strong></span>
      <span>Xuất bản: <time datetime="${escapeHtml(article.publishedAt)}">${viDate(article.publishedAt)}</time></span>
      <span>Cập nhật: <time datetime="${escapeHtml(article.updatedAt)}">${viDate(article.updatedAt)}</time></span>
      <span>${escapeHtml(article.readTime)}</span>
    </p>`;

  const visual = `<figure class="pxart-cover"><img src="${escapeHtml(article.image)}" alt="${escapeHtml(article.imageAlt)}" width="640" height="400" fetchpriority="high"></figure>`;

  const content = `<div class="px">
    <article>
    ${pxHero({
      eyebrow: `${article.category} · ${article.readTime}`,
      title: escapeHtml(article.title),
      lead: article.excerpt,
      meta,
      visual,
    })}

    ${pxSection({
      inner: `<div class="pxart">
        <aside class="pxart-toc" aria-label="Mục lục bài viết">
          <p class="pxart-toc__title">Mục lục</p>
          <ol>${toc.map((t) => `<li><a href="#${t.id}">${escapeHtml(t.label)}</a></li>`).join('')}</ol>
          <a class="pxb pxb--pri" href="/lien-he/">Nhận tư vấn${PX_ARROW}</a>
        </aside>
        <div class="pxprose pxart-body">
          <div class="pxart-answer" id="tom-tat" role="note">
            <p class="pxa-label"><span></span>Tóm tắt nhanh</p>
            <p>${escapeHtml(article.directAnswer)}</p>
          </div>
          ${body}
          ${(article.sources || []).length ? `<section><h2>Nguồn tham khảo</h2><ul>${article.sources.map(source => `<li><a href="${escapeHtml(source.url)}">${escapeHtml(source.title)}</a> · Đối chiếu ${escapeHtml(source.checkedAt)}</li>`).join('')}</ul></section>` : ''}
          <div class="pxart-next">
            <div>
              <p>Xem chi tiết <a href="${escapeHtml(article.targetServiceHref)}">${escapeHtml(article.targetServiceLabel)}</a> hoặc bắt đầu bằng <a href="/dich-vu-geo/audit-ai-visibility/">Audit AI Visibility</a> để biết thương hiệu đang ở đâu trên AI.</p>
            </div>
            <a class="pxb pxb--pri" href="/lien-he/">Trao đổi nhu cầu${PX_ARROW}</a>
          </div>
          <div class="pxart-author">
            <span class="pxart-avatar" aria-hidden="true">${escapeHtml(SITE.brandName.slice(0, 2))}</span>
            <div>
              <p><strong>${escapeHtml(article.author)}</strong></p>
              <p>Nội dung do đội ngũ ${escapeHtml(SITE.brandName)} biên soạn và rà soát. Bài được cập nhật khi các nền tảng AI thay đổi cách thu thập hoặc trích dẫn nguồn.</p>
            </div>
          </div>
        </div>
      </div>`,
    })}

    ${hasFaq ? pxSection({ id: 'cau-hoi', tone: 'soft', inner: pxFaq(article.faqs, { lead: 'Giải đáp ngắn những thắc mắc thường gặp về chủ đề này.' }) }) : ''}
    </article>

    ${pxSection({
      inner: `${pxHead({ eyebrow: 'Đọc tiếp', title: 'Bài viết liên quan', lead: 'Các bài trong thư viện kiến thức GEO.' })}
      ${renderArticleCards(related, { cols: 3 })}
      <p class="px-byline"><a href="/kien-thuc/">Xem tất cả bài viết trong Kiến thức GEO</a> · <a href="${escapeHtml(article.categoryHref)}">Danh mục ${escapeHtml(article.category)}</a></p>`,
    })}

    ${pxCta({
      eyebrow: 'Bước tiếp theo',
      title: 'Kiểm tra thương hiệu của bạn <em>trên AI</em>',
      text: 'Đội ngũ sẽ chạy thử bộ câu hỏi của ngành bạn và đề xuất việc cần làm trước.',
      actions: [
        { label: 'Trao đổi nhu cầu', href: '/lien-he/' },
        { label: 'Xem dịch vụ Audit', href: '/dich-vu-geo/audit-ai-visibility/', primary: false },
      ],
    })}
  </div>`;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    image: absoluteUrl(article.image),
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    inLanguage: 'vi',
    author: { '@type': 'Organization', name: article.author, url: absoluteUrl('/') },
    publisher: { '@type': 'Organization', name: SITE.brandName, url: absoluteUrl('/') },
    mainEntityOfPage: { '@type': 'WebPage', '@id': absoluteUrl(article.href) },
  };

  return renderLayout({
    title: `${article.title} | ${SITE.brandName}`,
    description: article.excerpt,
    canonicalPath: article.href,
    activePath: '/kien-thuc/',
    ogImage: article.image,
    breadcrumbs: [
      { label: 'Trang chủ', href: '/' },
      { label: 'Kiến thức GEO', href: '/kien-thuc/' },
      { label: article.category, href: article.categoryHref },
      { label: article.title, href: article.href },
    ],
    schemas: [articleSchema, ...(hasFaq ? [buildFaqSchema(article.faqs)] : [])],
    content,
  });
}
