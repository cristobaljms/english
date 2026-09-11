import { GuidePage } from './components/guide-page';
import { guideConfigs } from './lib/guides';
import { buildGuide, getMainSections } from './lib/markdown';

export default function Home() {
  const config = guideConfigs.b1b2;
  const { chapters, sections, html } = buildGuide(config.directory);

  return (
    <GuidePage
      title={config.title}
      subtitle={config.subtitle}
      eyebrow={config.eyebrow}
      html={html}
      chapters={chapters}
      mainSections={getMainSections(sections, config.includeAppendix)}
      navLinks={config.navLinks}
    />
  );
}
