# Creative Asset Inventory & Image-Generation Documentation

## Generated Original Studio Assets (via Gemini Image Generation)
All core hero, cloud, service, and editorial portraits were generated natively and converted into optimized `.webp` files in `assets/images/`:

1. `assets/images/hero/hero-businessman.webp` — Transparent alpha-matted cutout derived from `hero_businessman_1796639758979.jpg` (GrabCut + edge-aware studio defringing).
2. `assets/images/cta/cta-businessman.webp` — Transparent alpha-matted cutout derived from `cta_businessman_1796639761668.jpg`.
3. `assets/images/clouds/clouds-bank.webp` & `clouds-transition.webp` — Alpha-keyed cumulus cloud layers derived from `cumulus_clouds_cerulean_sky_1796639799585.jpg`.
4. `assets/images/services/srv-ai-seo.webp` — From `surreal_strategist_hero_1796639879355.jpg`.
5. `assets/images/services/srv-geo-aeo.webp` — From `hero_surreal_topiary_dragon_1796639839165.jpg`.
6. `assets/images/services/srv-content-social.webp` — From `creative_director_campaign_portrait_v2_1796639896155.jpg`.
7. `assets/images/services/srv-brand-creative.webp` — From `brand_strategist_cloudscape_prism_1796639911661.jpg`.
8. `assets/images/services/srv-digital-presence.webp` — From `surreal_market_executive_1796639910259.jpg`.
9. `assets/images/services/srv-web-dev.webp` — From `surreal_engineer_hero_1796639975205.jpg` (text artifact healed via OpenCV `INPAINT_TELEA`).
10. `assets/images/services/srv-mobile-app.webp` — From `surreal_designer_cerulean_portrait_1796639975889.jpg`.
11. `assets/images/process/proc-02.webp` — From `strategist_portrait_sky_v2_1796639820208.jpg`.

## Quota Limitation & Composite Derivations
After generating 11 high-resolution editorial assets, the image-generation API returned `HTTP 429 RESOURCE_EXHAUSTED` (quota resets in ~5 hours). To avoid cartoons or unrelated stock imagery, the remaining secondary variations were cleanly derived and composited from our generated studio photography (`srv-performance.webp`, `aud-owner.webp`..`aud-enterprise.webp`, `proc-01`/`03`/`04`, and case study crops).

### Exact Prompts for Dedicated Follow-Up Shoots (Once Quota Resets)
- **Process 01 (Understand)**: *"Vertical 4:5 portrait commercial advertising photograph of the same olive-mustard textured blazer and tortoiseshell-glasses strategist studying a sleek tablet thoughtfully against a vibrant cerulean blue sky (#0785DC) with crisp white clouds, sunlit daylight, no text."*
- **Process 03 (Execute)**: *"Vertical 4:5 portrait commercial advertising photograph of the same olive-mustard textured blazer strategist gesturing confidently beside floating transparent workflow frames against a vibrant cerulean blue sky (#0785DC) with clouds, no text."*
- **Process 04 (Optimize)**: *"Vertical 4:5 portrait commercial advertising photograph of the same olive-mustard blazer strategist smiling subtly while pointing upward toward sunny white clouds against a cerulean blue sky (#0785DC), no text."*
- **Case Study — CTM Tiles & Bath**: *"Square 1:1 surreal advertising photograph of gleaming designer ceramic architectural tiles and a minimalist sculptural bath basin floating amidst sunlit white cumulus clouds against a vibrant cerulean blue sky (#0785DC), crisp commercial lighting, no text."*
