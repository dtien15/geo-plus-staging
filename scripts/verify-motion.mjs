import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

// Shared GEO motion also runs on pages whose hero was replaced with a video.
// Missing optional hero elements must not be passed to GSAP; existing ones still animate.
const code = fs.readFileSync(new URL('../src/assets/geo-motion.js', import.meta.url), 'utf8');
for (const hasHero of [false, true]) {
  const hero = hasHero ? [{}] : [];
  const animated = [];
  const root = {
    dataset: {},
    querySelector: () => null,
    querySelectorAll: selector => selector === '.gx-hero-copy > *' ? hero : [],
  };
  vm.runInNewContext(code, {
    window: { gsap: {
      matchMedia: () => ({ add: (_query, setup) => setup() }),
      from: targets => {
        assert.ok(targets && targets.length, 'Empty GSAP target');
        animated.push(targets);
      },
    } },
    document: { querySelector: () => root, addEventListener() {} },
    IntersectionObserver: class { observe() {} disconnect() {} },
  });
  assert.equal(animated.length, hasHero ? 1 : 0);
}
console.log('Motion regression passed: optional hero targets are guarded; existing hero still animates.');
