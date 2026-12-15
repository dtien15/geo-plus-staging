/** Split hero with the supplied demonstration video. */
import { aiLogo, aiName } from './ai-logos.mjs';

const HERO_ENGINES = ['chatgpt', 'gemini', 'perplexity', 'aio', 'claude', 'copilot', 'deepseek', 'grok', 'metaai'];
const engineItems = () => HERO_ENGINES.map((k) => `<li>${aiLogo(k)}<span>${aiName(k)}</span></li>`).join('');

export function renderHomeHero() {
 return `<section class="hx hx-video" aria-labelledby="h1"><canvas class="hv-canvas" aria-hidden="true"></canvas><div class="gp-shell hv-grid">
 <div class="hv-copy"><h1 id="h1">Khách đang hỏi AI.<br>Thương hiệu bạn<br><em>có được <span class="hv-mark">nhắc tên?<svg viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M3 9 C50 3 120 2 197 7"/></svg></span></em></h1>
 <p class="hv-lead">GEO PLUS kiểm tra AI đang nói gì về thương hiệu bạn, rồi tối ưu nội dung và kỹ thuật website để AI có cơ sở hiểu đúng.</p>
 <div class="hv-conversion"><form class="hv-form" action="/lien-he/" method="get"><label class="sr-only" for="hero-website">Website của bạn</label><input id="hero-website" name="website" type="text" inputmode="url" autocomplete="url" placeholder="Nhập website của bạn" required><button class="tbtn" type="submit">Kiểm tra website</button></form><p class="hv-alt"><span class="hv-next">Bước sau, bạn để lại liên hệ để nhận kết quả.</span> Chưa có website? <a href="/lien-he/">Nhận tư vấn GEO</a></p><div class="hv-engines"><p>Đo trên các nền tảng AI</p><div class="hv-marquee"><ul class="hv-track">${engineItems()}</ul><ul class="hv-track" aria-hidden="true">${engineItems()}</ul></div></div></div></div>
 <div class="hv-browser"><div class="hv-browser-bar"><span class="hv-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="hv-address" aria-hidden="true">thuonghieucuaban.vn</span></div><div class="hv-media"><video id="home-hero-video" width="1440" height="1080" data-src="/assets/videos/home-hero-v4.mp4" poster="/assets/images/home-hero-poster-v4.webp" muted loop playsinline preload="none" aria-label="Video minh họa: GEO PLUS đo mức AI nhắc tên thương hiệu so với đối thủ, tối ưu nội dung và schema để AI hiểu đúng"></video></div></div>
 </div></section>`;
}
