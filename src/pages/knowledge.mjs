import { SITE, SILO_GROUPS } from '../data/site.mjs';
import { ARTICLES } from '../data/articles.mjs';
import { renderLayout, escapeHtml, absoluteUrl, buildFaqSchema } from '../components/layout.mjs';
import { pxHero, pxVisual, pxAnswer, pxHead, pxSection, pxCards, pxFaq, pxCta, PX_ARROW } from '../components/px.mjs';

const KNOWLEDGE_CATEGORIES = [
  { href: '/kien-thuc/geo-co-ban/', icon: 'spark', title: 'GEO cơ bản', desc: 'Khái niệm bằng ví dụ: GEO khác gì tối ưu tìm kiếm, khách hàng được lợi gì và nên hỏi nhà cung cấp điều nào.' },
  { href: '/kien-thuc/nen-tang-ai/', icon: 'bot', title: 'Nền tảng AI', desc: 'Cách ChatGPT, Google AI Overviews, Perplexity và Gemini đọc website và chọn nguồn để trích dẫn.' },
  { href: '/kien-thuc/huong-dan/', icon: 'doc', title: 'Hướng dẫn thực hành', desc: 'Các bước tự xem nội dung và thông tin website; có hướng dẫn phần nào cần người quản trị hỗ trợ.' },
  { href: '/kien-thuc/nghien-cuu/', icon: 'chart', title: 'Nghiên cứu & dữ liệu', desc: 'Cách lưu câu trả lời, tính tỷ lệ được nhắc tên và hiểu giới hạn của dữ liệu trước khi kết luận.' },
];

const STYLE = '';

/* The bai viet co anh (dung chung cho hub va danh muc). */
export function renderArticleCards(list, { cols = 2 } = {}) {
  return `<div class="pxc-grid cols-${cols}">${list
    .map(
      (a) => `<article class="pxc pxc--media">
      <a class="pxc-thumb" href="${escapeHtml(a.href)}" tabindex="-1" aria-hidden="true"><img src="${escapeHtml(a.image)}" alt="${escapeHtml(a.imageAlt)}" width="640" height="360" loading="lazy"></a>
      <div class="pxc-body">
        <div class="pxc-top"><span class="pxc-tag">${escapeHtml(a.category)}</span><span class="pxc-meta">${escapeHtml(a.readTime)}</span></div>
        <h3><a href="${escapeHtml(a.href)}">${escapeHtml(a.title)}</a></h3>
        <p>${escapeHtml(a.excerpt)}</p>
        <a class="pxc-more" href="${escapeHtml(a.href)}">Đọc: ${escapeHtml(a.title)} ${PX_ARROW}</a>
      </div>
    </article>`
    )
    .join('')}</div>`;
}

const CAT_NAV = KNOWLEDGE_CATEGORIES.map((c) => ({ label: c.title, href: c.href }));

function catLayout({ title, description, path, label, content, items = [], schemas = [] }) {
  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: label,
    url: absoluteUrl(path),
    description,
    inLanguage: 'vi',
    ...(items.length
      ? {
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: items.map((item, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: item.name,
              url: absoluteUrl(item.href),
            })),
          },
        }
      : {}),
  };

  return renderLayout({
    title,
    description,
    canonicalPath: path,
    activePath: '/kien-thuc/',
    breadcrumbs: [
      { label: 'Trang chủ', href: '/' },
      { label: 'Kiến thức GEO', href: '/kien-thuc/' },
      { label, href: path },
    ],
    head: STYLE,
    schemas: [collectionSchema, ...schemas],
    content,
  });
}

function otherCats(path) {
  return pxSection({
    tone: 'soft',
    inner: `${pxHead({ eyebrow: 'Danh mục khác', title: 'Tiếp tục tìm hiểu' })}
    ${pxCards(KNOWLEDGE_CATEGORIES.filter((c) => c.href !== path).map((c) => ({ icon: c.icon, title: c.title, text: c.desc, href: c.href, more: `Xem ${c.title}` })), { cols: 3 })}`,
  });
}

const KNOWLEDGE_CTA = pxCta({
  eyebrow: 'Từ kiến thức đến hành động',
  title: 'Muốn biết website của bạn <em>đang ở đâu</em> trên AI?',
  text: 'Audit AI Visibility đo thương hiệu trên bộ câu hỏi thật của khách hàng và chỉ ra việc cần làm trước.',
  actions: [
    { label: 'Trao đổi nhu cầu', href: '/lien-he/' },
    { label: 'Xem dịch vụ Audit', href: '/dich-vu-geo/audit-ai-visibility/' },
  ],
});

export function renderKnowledgeHubPage() {
  const group = SILO_GROUPS.find((g) => g.id === 'kien-thuc');

  const content = `<div class="px">
    ${pxHero({
      eyebrow: 'Kiến thức GEO',
      title: 'Thư viện kiến thức <em>GEO & AI Search</em>',
      lead: 'Giải thích rõ ràng, có ví dụ và các bước làm được ngay: từ GEO là gì, AI chọn nguồn thế nào, đến cách tự kiểm tra website của bạn.',
      actions: [
        { label: 'Đọc GEO là gì', href: '/kien-thuc/geo-co-ban/geo-la-gi/' },
        { label: 'Công cụ miễn phí', href: '/cong-cu/', primary: false },
      ],
      visual: pxVisual('content', { question: 'GEO là gì và khác SEO thế nào?' }),
      nav: CAT_NAV,
    })}

    ${pxAnswer({
      question: 'Nên bắt đầu đọc từ đâu?',
      answer: 'Nếu mới tìm hiểu, hãy đọc <a href="/kien-thuc/geo-co-ban/geo-la-gi/">GEO là gì</a> để nắm khái niệm Generative Engine Optimization. Sau đó xem cách từng nền tảng AI chọn nguồn, rồi dùng các bài hướng dẫn thực hành và công cụ miễn phí để tự kiểm tra website của bạn.',
      facts: [['Danh mục', '4 nhóm chủ đề'], ['Bài đã xuất bản', `${ARTICLES.length} bài`], ['Đơn vị biên soạn', `Đội ngũ ${SITE.brandName}`]],
    })}

    ${pxSection({
      tone: 'soft',
      inner: `${pxHead({ eyebrow: 'Danh mục', title: '4 nhóm chủ đề <em>nền tảng</em>', lead: 'Mỗi danh mục dẫn tới bài hướng dẫn chi tiết và dịch vụ GEO liên quan.' })}
      ${pxCards(KNOWLEDGE_CATEGORIES.map((c) => ({ icon: c.icon, title: c.title, text: c.desc, href: c.href, more: `Xem ${c.title}` })), { cols: 4 })}`,
    })}

    ${pxSection({
      id: 'bai-viet',
      inner: `${pxHead({ eyebrow: 'Bài viết', title: 'Bài viết mới nhất', lead: 'Mỗi bài có đoạn tóm tắt ngắn ở đầu, mục lục và câu hỏi thường gặp.' })}
      ${renderArticleCards(ARTICLES, { cols: 2 })}`,
    })}

    ${KNOWLEDGE_CTA}
  </div>`;

  return renderLayout({
    title: `${group.label} | Tài liệu & Hướng dẫn - ${SITE.brandName}`,
    description: group.description,
    canonicalPath: group.href,
    activePath: group.href,
    breadcrumbs: [
      { label: 'Trang chủ', href: '/' },
      { label: group.label, href: group.href },
    ],
    head: STYLE,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: group.label,
        url: absoluteUrl(group.href),
        description: group.description,
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: ARTICLES.map((a, i) => ({ '@type': 'ListItem', position: i + 1, name: a.title, url: absoluteUrl(a.href) })),
        },
      },
    ],
    content,
  });
}

export function renderKnowledgeBasicsPage() {
  const glossary = [
    { icon: 'spark', title: 'GEO (Generative Engine Optimization)', text: 'Cải thiện nội dung và thông tin doanh nghiệp trong môi trường tìm kiếm tạo sinh; theo dõi thương hiệu được nhắc đến thế nào.' },
    { icon: 'search', title: 'AI Visibility', text: 'Mức độ thương hiệu xuất hiện, và xuất hiện chính xác, trong câu trả lời của ChatGPT, Perplexity, AI Overviews, Gemini.' },
    { icon: 'doc', title: 'Trả lời trực diện (ngắn gọn, đủ ý)', text: 'Trả lời ngay điều người đọc đang hỏi, sau đó mới giải thích và đưa ví dụ. Độ dài phụ thuộc điều cần nói, không phải công thức bảo đảm được trích dẫn.' },
    { icon: 'code', title: 'llms.txt', text: 'Tệp văn bản tóm tắt website và liên kết trang chính. Không phải mọi nền tảng AI đều cam kết sử dụng.' },
    { icon: 'net', title: 'Entity (thực thể)', text: 'Một đối tượng được mô tả nhất quán, như công ty, người hoặc sản phẩm. Ví dụ: tên dịch vụ trên website khớp hồ sơ chính thức.' },
    { icon: 'chart', title: 'Share of Voice trên AI', text: 'Tỷ lệ số lần thương hiệu được nhắc trên tổng số lượt chạy một bộ câu hỏi cố định.' },
  ];
  const ownArticles = ARTICLES.filter((a) => a.categoryHref === '/kien-thuc/geo-co-ban/');

  const content = `<div class="px">
    ${pxHero({
      eyebrow: 'Kiến thức GEO · Cơ bản',
      title: 'GEO cơ bản: <em>nền tảng</em> để AI hiểu đúng',
      lead: 'Dành cho người mới: hiểu GEO qua ví dụ, phân biệt với tối ưu tìm kiếm (SEO) và biết cách trao đổi với nhà cung cấp mà chưa cần kiến thức lập trình.',
      actions: [
        { label: 'Đọc GEO là gì', href: '/kien-thuc/geo-co-ban/geo-la-gi/' },
        { label: 'Xem dịch vụ GEO', href: '/dich-vu-geo/', primary: false },
      ],
      visual: pxVisual('content', { question: 'GEO khác SEO ở điểm nào?' }),
      nav: CAT_NAV,
    })}

    ${pxAnswer({
      question: 'GEO khác SEO ở điểm nào?',
      answer: 'SEO giúp trang xếp hạng cao trong danh sách kết quả tìm kiếm. GEO giúp thương hiệu được công cụ AI nhắc tên và trích nguồn trong câu trả lời tổng hợp. GEO xây trên nền SEO tốt, bổ sung đoạn trả lời trực diện, dữ liệu có cấu trúc, khả năng đọc của AI crawler và nhắc tên từ nguồn bên ngoài.',
    })}

    ${pxSection({
      id: 'so-sanh',
      inner: `${pxHead({ eyebrow: 'So sánh nhanh', title: 'GEO, SEO và AEO khác nhau thế nào?' })}
      <div class="px-table-wrap"><table class="px-table">
        <thead><tr><th scope="col">Phương pháp</th><th scope="col">Mục tiêu chính</th><th scope="col">Yếu tố trọng tâm</th></tr></thead>
        <tbody>
          <tr><th scope="row">SEO</th><td>Xếp hạng cao trong danh sách kết quả tìm kiếm</td><td>Từ khóa, liên kết nội bộ, kỹ thuật crawl, liên kết từ website khác</td></tr>
          <tr><th scope="row">AEO</th><td>Trả lời trực tiếp câu hỏi ngắn, tìm kiếm giọng nói</td><td>Đoạn hỏi đáp súc tích, đoạn trích nổi bật, schema FAQ</td></tr>
          <tr><th scope="row">GEO</th><td>Được công cụ AI tổng hợp nhắc tên và trích nguồn</td><td>Trả lời trực diện, thực thể rõ ràng, <code>llms.txt</code>, nhắc tên từ nguồn uy tín, số liệu có nguồn</td></tr>
        </tbody>
      </table></div>`,
    })}

    ${pxSection({
      id: 'thuat-ngu',
      tone: 'soft',
      inner: `${pxHead({ eyebrow: 'Thuật ngữ', title: '6 thuật ngữ GEO <em>cần biết</em>' })}
      ${pxCards(glossary, { cols: 3 })}
      <p class="px-byline">Đơn vị biên soạn: Đội ngũ ${escapeHtml(SITE.brandName)} · Cập nhật <time datetime="2026-12-08">08/12/2026</time></p>`,
    })}

    ${ownArticles.length ? pxSection({ inner: `${pxHead({ eyebrow: 'Bài viết', title: 'Bài viết trong danh mục' })}${renderArticleCards(ownArticles, { cols: 2 })}` }) : ''}

    ${otherCats('/kien-thuc/geo-co-ban/')}
    ${KNOWLEDGE_CTA}
  </div>`;

  return catLayout({
    title: `GEO cơ bản | Kiến thức GEO - ${SITE.brandName}`,
    description: 'Kiến thức GEO cơ bản: phân biệt GEO, SEO, AEO bằng bảng so sánh và giải thích 6 thuật ngữ nền tảng cho tìm kiếm bằng AI.',
    path: '/kien-thuc/geo-co-ban/',
    label: 'GEO cơ bản',
    items: ownArticles.map((a) => ({ name: a.title, href: a.href })),
    content,
  });
}

export function renderKnowledgePlatformsPage() {
  const platforms = [
    { name: 'Google AI Overviews', crawler: 'Googlebot (thu thập cho Google Search)', how: 'Lựa chọn nội dung trong hệ thống tìm kiếm của Google để trả lời từng truy vấn; không có bảo đảm được hiển thị.', action: 'Giữ trang truy cập được, thông tin hữu ích và nhất quán. Không cần tệp AI riêng để xuất hiện trong Google Search.' },
    { name: 'ChatGPT Search', crawler: 'OAI-SearchBot (tìm kiếm)', how: 'OAI-SearchBot phục vụ tìm kiếm; GPTBot có mục đích huấn luyện khác. Quyền cho phép từng loại cần được doanh nghiệp lựa chọn.', action: 'Kiểm tra quyền truy cập cho tìm kiếm và đối chiếu thông tin từ trang chính thức. Không đồng nhất mở quyền huấn luyện với được dẫn nguồn.' },
    { name: 'Perplexity', crawler: 'PerplexityBot (công cụ tự động)', how: 'Câu trả lời có thể kèm nguồn tham khảo. Sự có mặt của một trang thay đổi theo câu hỏi và thời điểm.', action: 'Kiểm tra khả năng truy cập, thông tin trên trang và đường dẫn thực tế trong các lượt đo.' },
    { name: 'Google Gemini', crawler: 'Google-Extended là hướng dẫn sử dụng nội dung', how: 'Google-Extended liên quan cách nội dung được sử dụng trong một số sản phẩm AI; không phải bot thu thập riêng cho thứ hạng Google Search.', action: 'Đọc hướng dẫn của Google và xác nhận lựa chọn với người quản trị trước khi thay đổi quyền.' },
  ];

  const content = `<div class="px">
    ${pxHero({
      eyebrow: 'Kiến thức GEO · Nền tảng AI',
      title: '4 nền tảng AI: <em>đọc và trích nguồn</em> thế nào?',
      lead: 'Phân biệt cách nền tảng truy cập website và cách sử dụng nội dung. Trang này dành cho người phụ trách marketing phối hợp với quản trị website; không cần biết lập trình để đọc phần tổng quan.',
      actions: [
        { label: 'Kiểm tra llms.txt', href: '/cong-cu/kiem-tra-llms-txt/' },
        { label: 'Dịch vụ llms.txt', href: '/dich-vu-geo/schema-entity/', primary: false },
      ],
      visual: pxVisual('crawl'),
      nav: CAT_NAV,
    })}

    ${pxAnswer({
      question: 'Các nền tảng AI chọn nguồn để trích dẫn như thế nào?',
      answer: 'Mỗi nền tảng có cách truy cập và sử dụng nguồn riêng. Chủ website cần biết trang có được đọc, thông tin có đúng và quyền nào đã cho phép. Không thể suy ra nguyên nhân được chọn chỉ từ một câu trả lời; cơ chế lựa chọn nguồn không được công bố đầy đủ.',
    })}

    ${pxSection({
      id: 'bang-so-sanh',
      tone: 'soft',
      inner: `${pxHead({ eyebrow: 'So sánh', title: 'Mỗi nền tảng AI <em>đọc website của bạn ra sao?</em>', lead: 'Tổng hợp từ tài liệu công khai của các nền tảng và quan sát thực tế; có thể thay đổi theo thời gian.' })}
      <div class="px-table-wrap"><table class="px-table">
        <thead><tr><th scope="col">Nền tảng</th><th scope="col">Bot thu thập</th><th scope="col">Điều cần hiểu</th><th scope="col">Việc nên làm</th></tr></thead>
        <tbody>${platforms.map((p) => `<tr><th scope="row">${escapeHtml(p.name)}</th><td><code>${escapeHtml(p.crawler)}</code></td><td>${escapeHtml(p.how)}</td><td>${escapeHtml(p.action)}</td></tr>`).join('')}</tbody>
      </table></div>
      <p class="px-byline">Biên soạn: Đội ngũ ${escapeHtml(SITE.brandName)} · Cập nhật <time datetime="2026-12-07">07/12/2026</time> · Nguồn đối chiếu: <a href="https://developers.google.com/search/docs/appearance/ai-features">Google Search Central</a> · <a href="https://developers.openai.com/api/docs/bots">Tài liệu công cụ truy cập của OpenAI</a>. Đọc thêm: <a href="/kien-thuc/huong-dan/llms-txt-la-gi/">llms.txt là gì</a> · <a href="/dich-vu-geo/schema-entity/">dịch vụ mở đường cho AI crawler</a></p>`,
    })}

    ${otherCats('/kien-thuc/nen-tang-ai/')}
    ${KNOWLEDGE_CTA}
  </div>`;

  return catLayout({
    title: `Nền tảng AI Search | Kiến thức GEO - ${SITE.brandName}`,
    description: 'Cách Google AI Overviews, ChatGPT Search, Perplexity và Gemini thu thập website và chọn nguồn trích dẫn, kèm việc nên làm cho từng nền tảng.',
    path: '/kien-thuc/nen-tang-ai/',
    label: 'Nền tảng AI',
    items: [
      { name: 'llms.txt là gì?', href: '/kien-thuc/huong-dan/llms-txt-la-gi/' },
      { name: 'Kiểm tra llms.txt & robots.txt', href: '/cong-cu/kiem-tra-llms-txt/' },
      { name: 'Tối ưu kỹ thuật GEO', href: '/dich-vu-geo/schema-entity/' },
    ],
    content,
  });
}

export function renderKnowledgeGuidesPage() {
  const guides = ARTICLES.filter((a) => a.categoryHref === '/kien-thuc/huong-dan/');
  const content = `<div class="px">
    ${pxHero({
      eyebrow: 'Kiến thức GEO · Hướng dẫn',
      title: 'Hướng dẫn GEO <em>từng bước</em>',
      lead: 'Bài hướng dẫn cho đội kỹ thuật và nội dung: đo AI Visibility, checklist audit website, cấu hình llms.txt. Mỗi bài có các bước làm được ngay.',
      actions: [
        { label: 'Công cụ miễn phí', href: '/cong-cu/' },
        { label: 'Xem dịch vụ GEO', href: '/dich-vu-geo/', primary: false },
      ],
      visual: pxVisual('schema'),
      nav: CAT_NAV,
    })}

    ${pxSection({
      id: 'bai-viet',
      inner: `${pxHead({ eyebrow: 'Bài hướng dẫn', title: `${guides.length} bài hướng dẫn <em>đã xuất bản</em>`, lead: 'Các bài mới được bổ sung dần theo cụm chủ đề của từng dịch vụ.' })}
      ${renderArticleCards(guides, { cols: 3 })}`,
    })}

    ${otherCats('/kien-thuc/huong-dan/')}
    ${KNOWLEDGE_CTA}
  </div>`;

  return catLayout({
    title: `Hướng dẫn thực hành GEO | Kiến thức GEO - ${SITE.brandName}`,
    description: 'Hướng dẫn tự kiểm tra nội dung, thông tin website và cách ghi nhận câu trả lời AI. Xem phần có thể tự làm và phần cần người quản trị hỗ trợ.',
    path: '/kien-thuc/huong-dan/',
    label: 'Hướng dẫn thực hành',
    items: guides.map((a) => ({ name: a.title, href: a.href })),
    content,
  });
}

export function renderKnowledgeResearchPage() {
  const observations = [
    { icon: 'code', title: 'Nội dung có trong HTML', text: 'Trang chỉ hiển thị nội dung sau khi chạy JavaScript có nguy cơ bị bot bỏ sót nội dung chính nếu không dựng sẵn HTML.' },
    { icon: 'doc', title: 'Đoạn trả lời ngắn gọn, đủ ý', text: 'Đoạn đầu nêu rõ ý chính để người đọc hiểu nhanh. Đây là cách biên tập dễ đọc, không phải tiêu chí xếp hạng đã được xác nhận.' },
    { icon: 'net', title: 'Thông tin thực thể nhất quán', text: 'Tên, dịch vụ, FAQ và hồ sơ bên ngoài thống nhất giúp giảm sai lệch khi AI tổng hợp từ nhiều nguồn.' },
    { icon: 'layers', title: 'Đường đi giữa các trang rõ ràng', text: 'Menu, liên kết trong bài và đường dẫn điều hướng giúp người đọc tìm trang liên quan. Cần kiểm tra thực tế để biết công cụ tìm kiếm có truy cập đủ nội dung hay không.' },
  ];
  const method = [
    { title: 'Chọn bộ câu hỏi', text: 'Từ 50 câu theo hành trình mua: tìm hiểu, so sánh, chọn nhà cung cấp.' },
    { title: 'Chạy lặp lại', text: 'Mỗi câu chạy nhiều lần trên từng nền tảng để giảm sai lệch do câu trả lời thay đổi.' },
    { title: 'Ghi nhận', text: 'Có nhắc tên không, có dẫn link không, thông tin đúng hoặc sai và đối thủ xuất hiện.' },
    { title: 'So sánh giữa các kỳ', text: 'Giữ nguyên bộ câu hỏi để đối chiếu thay đổi, đồng thời ghi nhận các yếu tố khác có thể ảnh hưởng.' },
  ];
  const faqs = [
    { question: 'Nghiên cứu dữ liệu trong GEO tập trung vào điều gì?', answer: 'Tập trung đo sự thay đổi tỷ lệ nhắc tên thương hiệu, trang được trích dẫn và lỗi truy cập của AI crawler trên cùng một bộ câu hỏi cố định qua các mốc thời gian, thay vì thử ngẫu nhiên từng câu.' },
    { question: 'Vì sao không dùng một lần hỏi AI để kết luận?', answer: 'Câu trả lời của AI thay đổi theo thời điểm, cách hỏi và ngữ cảnh. Một lần hỏi chỉ là một mẫu. Chạy lặp lại trên bộ câu hỏi cố định cho số liệu ổn định và so sánh được giữa các kỳ.' },
    { question: 'Các quan sát trên trang này có phải số liệu đo được không?', answer: 'Không. Đây là các quan sát thực hành và nguyên tắc kỹ thuật phổ biến, dùng làm giả thuyết để kiểm tra trên chính bộ câu hỏi của doanh nghiệp, không phải kết quả nghiên cứu định lượng.' },
  ];

  const content = `<div class="px">
    ${pxHero({
      eyebrow: 'Kiến thức GEO · Nghiên cứu',
      title: 'Đo lường GEO <em>có cơ sở</em>',
      lead: 'Phương pháp đo bằng bộ câu hỏi cố định và các yếu tố kỹ thuật, nội dung đáng theo dõi khi đánh giá khả năng AI trích dẫn website.',
      actions: [
        { label: 'Dịch vụ theo dõi', href: '/dich-vu-geo/goi-geo-tron-goi/' },
        { label: 'Xem dịch vụ Audit', href: '/dich-vu-geo/audit-ai-visibility/', primary: false },
      ],
      visual: pxVisual('track'),
      nav: CAT_NAV,
    })}

    ${pxAnswer({
      question: 'Đo hiệu quả GEO bằng cách nào?',
      answer: 'Có thể bắt đầu bằng một bộ câu hỏi cố định theo hành trình mua của khách hàng, chạy lặp lại trên từng nền tảng AI và ghi nhận thương hiệu có được nhắc tên, dẫn link hay không. Giữ nguyên bộ câu hỏi giữa các kỳ để so sánh thay đổi sau mỗi đợt tối ưu.',
    })}

    ${pxSection({
      id: 'phuong-phap',
      tone: 'dark',
      inner: `${pxHead({ eyebrow: 'Phương pháp', title: 'Đo bằng <em>bộ câu hỏi cố định</em>' })}
      ${pxCards(method.map((m) => ({ title: m.title, text: m.text })), { cols: 4, numbered: true })}`,
    })}

    ${pxSection({
      id: 'yeu-to',
      tone: 'soft',
      inner: `${pxHead({ eyebrow: 'Quan sát thực hành', title: '4 yếu tố đáng theo dõi', lead: 'Là giả thuyết để kiểm tra trên bộ câu hỏi của ngành bạn, không phải số liệu nghiên cứu định lượng.' })}
      ${pxCards(observations, { cols: 4 })}
      <p class="px-byline">Đơn vị biên soạn: Đội ngũ ${escapeHtml(SITE.brandName)} · Cập nhật <time datetime="2026-12-08">08/12/2026</time></p>`,
    })}

    ${pxSection({ id: 'cau-hoi', inner: pxFaq(faqs) })}
    ${otherCats('/kien-thuc/nghien-cuu/')}
    ${KNOWLEDGE_CTA}
  </div>`;

  return catLayout({
    title: `Nghiên cứu & dữ liệu GEO | Kiến thức GEO - ${SITE.brandName}`,
    description: 'Hiểu cách ghi nhận thương hiệu trên AI, so sánh dữ liệu giữa các kỳ và giới hạn của từng phép đo. Xem ví dụ trước khi đánh giá hiệu quả dự án.',
    path: '/kien-thuc/nghien-cuu/',
    label: 'Nghiên cứu & dữ liệu',
    items: [
      { name: 'AI Visibility: kiểm tra thương hiệu trên AI', href: '/kien-thuc/huong-dan/ai-visibility-la-gi/' },
      { name: 'Audit AI Visibility', href: '/dich-vu-geo/audit-ai-visibility/' },
      { name: 'Gói GEO trọn gói', href: '/dich-vu-geo/goi-geo-tron-goi/' },
    ],
    schemas: [buildFaqSchema(faqs)],
    content,
  });
}
