/** Split hero with the supplied demonstration video. */
import { aiLogo, aiName } from './ai-logos.mjs';

const HERO_ENGINES = ['chatgpt', 'gemini', 'perplexity', 'aio'];

export function renderHomeHero() {
 return `<section class="hx hx-video" aria-labelledby="h1"><canvas class="hv-canvas" aria-hidden="true"></canvas><div class="gp-shell hv-grid">
 <div class="hv-copy"><h1 id="h1"><span class="hv-kicker">Dịch vụ GEO cho doanh nghiệp</span> Khách đang hỏi AI.<br>Thương hiệu bạn<br><em>có được nhắc tên?</em></h1>
 <p class="hv-lead">GEO PLUS kiểm tra AI đang nói gì về thương hiệu bạn, rồi cải thiện nội dung và kỹ thuật website để AI có cơ sở hiểu đúng. Bạn biết website thiếu gì và nên làm việc nào trước.</p>
 <div class="hv-conversion"><form class="hv-form" action="/lien-he/" method="get"><label class="sr-only" for="hero-website">Website của bạn</label><input id="hero-website" name="website" type="text" inputmode="url" autocomplete="url" placeholder="Nhập website của bạn" required><button class="tbtn" type="submit">Nhận tư vấn GEO</button></form><p class="hv-next">Bước sau: để lại liên hệ, đội ngũ xem website rồi trao đổi với bạn.</p><div class="hv-engines"><p>Đo cách thương hiệu được nhắc trên</p><ul>${HERO_ENGINES.map((k) => `<li>${aiLogo(k)}<span>${aiName(k)}</span></li>`).join('')}</ul></div></div></div>
 <div class="hv-browser"><div class="hv-browser-bar"><span class="hv-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="hv-address" aria-hidden="true">yourwebsite.com</span></div><div class="hv-media"><video id="home-hero-video" width="1920" height="1080" data-src="/assets/videos/home-hero.mp4" poster="/assets/images/home-hero-poster.webp" muted loop playsinline preload="none" aria-label="Video minh họa trải nghiệm tìm kiếm bằng AI"></video><span class="hv-tag">Video minh họa</span></div></div>
 </div></section>`;
}
