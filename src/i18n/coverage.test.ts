import { describe, expect, it } from 'vitest';
import { CONTENT_AR, loadContent, withFallback } from './content';
import { READY_LANGS } from './availability';
import { LANGUAGES } from './languages';
import { loadStrings } from './strings';
import { PEP_URGENCY, PEP_DETAILS, PREP_DETAILS } from '../data/preventionDetails';
import { buildAssistantDocs } from '../components/assistant/buildAssistantDocs';
import { newsForLanguage } from '../pages/NewsPage';
import { NEWS_ARTICLES } from '../data/news';
import { NEWS_ARTICLES_EN } from './content/en/news';
import sitemapXml from '../../public/sitemap.xml?raw';

describe('language coverage', () => {
  it('offers all ten languages in production', () => {
    expect([...READY_LANGS].sort()).toEqual(['ar', 'de', 'en', 'es', 'fr', 'hi', 'sw', 'tr', 'ur', 'zh']);
  });

  it('keeps the same news routes in Arabic and English', () => {
    expect(NEWS_ARTICLES_EN.map(a => a.slug).sort()).toEqual(NEWS_ARTICLES.map(a => a.slug).sort());
  });

  for (const { code } of LANGUAGES) {
    it(`resolves news and guide content for ${code}`, async () => {
      const news = newsForLanguage(code);
      expect(news.articles).toBe(code === 'ar' ? NEWS_ARTICLES : NEWS_ARTICLES_EN);
      expect(news.isFallback).toBe(!['ar', 'en'].includes(code));
      const bundle = await loadContent(code);
      const toc = bundle.tocGroups.flatMap(group => group.items);
      expect(toc.filter(item => item.route === '/vaccines')).toHaveLength(1);
      expect(toc.filter(item => item.route === '/prevention')).toHaveLength(1);
      expect(toc.find(item => item.id === 'testing')?.route).toBe('/testing');
      expect(toc.filter(item => item.route === '/testing')).toHaveLength(1);
      // Index completeness: every article + main page, every language.
      const tocIds = toc.map(item => item.id);
      for (const section of bundle.guideSections) expect(tocIds).toContain(section.slug);
      for (const id of ['testing','prevention','vaccines','urgent','services','booking','news','search','about','contact','sources','privacy']) {
        expect(tocIds).toContain(id);
      }
      expect(bundle.tocGroups.find(g => g.id === 'body-rights')?.items.map(i => i.id))
        .toEqual(['hormones-transgender','vaginal-health','positive-sexual-health','female-genital-mutilation','menstrual-cycle-mood','contraception-choices','gynecologist-visit','child-marriage','beauty-standards']);
      expect(bundle.mobileChips.map(c => c.id).sort())
        .toEqual(bundle.guideSections.map(s2 => s2.slug).sort());
      const dict = await loadStrings(code);
      const docs = buildAssistantDocs(bundle, news.articles, (key, ar) => dict[key] ?? ar);
      expect(docs.find(doc => doc.id === 'prevention-vaccines')?.route).toBe('/vaccines');
      expect(docs.find(doc => doc.id === 'prevention-pep')?.route).toBe('/prevention#pep');
      expect(docs.find(doc => doc.id === 'testing')?.route).toBe('/testing');
      if (code === 'ar') return;
      for (const [key] of [PEP_URGENCY, ...PEP_DETAILS, ...PREP_DETAILS]) expect(dict[key]).toBeTruthy();
      expect(dict[PEP_URGENCY[0]]).toContain('72');
      expect(dict['prevention.pepCourse']).toContain('28');
      expect(dict['pep.titleBefore'] + dict['pep.titleAfter']).toContain('72');
      expect(bundle.guideSections.map(s => s.slug)).toEqual(CONTENT_AR.guideSections.map(s => s.slug));
      expect(Object.values(bundle.sectionFallbacks ?? {})).not.toContain('ar');
      for (const section of bundle.guideSections) {
        expect(section.category).toBe(CONTENT_AR.guideMap[section.slug].category);
      }
      for (const source of bundle.sources) {
        expect(source.url).toBe(CONTENT_AR.sourceMap[source.id].url);
      }
    });
  }

  // Ali: «مع كل تحديث الفهرس» — the index is updated with every update.
  it('index (TOC + chips + sitemap) includes every article and page exactly once', async () => {
    const pages = ['testing','prevention','vaccines','urgent','services','booking','news','search','about','contact','sources','privacy'];
    const latest = ['female-genital-mutilation','menstrual-cycle-mood','contraception-choices','gynecologist-visit','child-marriage','beauty-standards'];
    for (const { code } of LANGUAGES) {
      const bundle = await loadContent(code);
      const tocIds = bundle.tocGroups.flatMap(group => group.items).map(item => item.id);
      expect(new Set(tocIds).size).toBe(tocIds.length);
      expect(tocIds.sort()).toEqual([...bundle.guideSections.map(s => s.slug), ...pages].sort());
      for (const slug of latest) expect(tocIds).toContain(slug);
      expect(bundle.mobileChips.map(c => c.id).sort())
        .toEqual(bundle.guideSections.map(s => s.slug).sort());
    }
    const sitemap = sitemapXml as string;
    for (const section of CONTENT_AR.guideSections) {
      expect(sitemap).toContain(`#/guide/${section.slug}</loc>`);
    }
    for (const page of pages) expect(sitemap).toContain(`#/${page}</loc>`);
    expect(sitemap.match(/<url>/g)).toHaveLength(CONTENT_AR.guideSections.length + pages.length + 2);
  });

  it('fills only missing sections from English', async () => {
    const fr = await loadContent('fr');
    const en = await loadContent('en');
    const result = await withFallback({
      ...fr,
      guideSections: fr.guideSections.filter(s => s.slug !== 'hiv'),
    }, 'fr');
    expect(result.guideMap.hiv).toBe(en.guideMap.hiv);
    expect(result.sectionFallbacks).toEqual({ hiv: 'en' });
    expect(result.tocGroups.flatMap(group => group.items).filter(item => item.route === '/vaccines')).toHaveLength(1);
    expect(result.guideMap.intro.title).toBe(fr.guideMap.intro.title);
  });
});
