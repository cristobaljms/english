import { GuidePage } from '../components/guide-page';
import { guideConfigs } from '../lib/guides';
import { buildGuide, getMainSections } from '../lib/markdown';

export default function SoftwareEngineeringGuide() {
  const config = guideConfigs.softwareEngineering;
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