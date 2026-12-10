/** Split hero with the supplied demonstration video. */
import { aiLogo, aiName } from './ai-logos.mjs';

const HERO_ENGINES = ['chatgpt', 'gemini', 'perplexity', 'aio'];

export function renderHomeHero() {
 return `<section class="hx hx-video" aria-labelledby="h1"><div class="gp-shell hv-grid">
 <div class="hv-copy"><h1 id="h1">Khách đang hỏi AI.<br>Thương hiệu bạn<br><em>có được nhắc tên?</em></h1>
 <p class="hv-lead">GEO PLUS kiểm tra thương hiệu trên AI, cải thiện nội dung và kỹ thuật website để AI có cơ sở hiểu đúng doanh nghiệp bạn. Bạn biết website đang thiếu gì và nên ưu tiên việc nào.</p>
 <div class="hv-conversion"><form class="hv-form" action="/lien-he/" method="get"><label class="sr-only" for="hero-website">Website của bạn</label><input id="hero-website" name="website" type="text" inputmode="url" autocomplete="url" placeholder="Nhập website của bạn" required aria-describedby="hero-form-note"><button class="tbtn" type="submit">Kiểm tra website ngay</button></form><p id="hero-form-note" class="hv-form-note">Tiếp tục ở trang tư vấn để bổ sung tên và email.</p><div class="hv-engines"><p>Hỗ trợ đánh giá khả năng sẵn sàng cho AI Search</p><ul>${HERO_ENGINES.map((k) => `<li>${aiLogo(k)}<span>${aiName(k)}</span></li>`).join('')}</ul></div></div></div>
 <div class="hv-browser"><div class="hv-browser-bar"><span class="hv-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="hv-address" aria-hidden="true">yourwebsite.com</span></div><div class="hv-media"><video id="home-hero-video" width="1920" height="1080" src="/assets/videos/home-hero.mp4" poster="/assets/images/home-hero-poster.webp" autoplay muted loop playsinline preload="metadata" controls aria-label="Video minh họa trải nghiệm tìm kiếm bằng AI"></video></div></div>
 </div></section>`;
}
