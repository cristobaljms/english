import { GuidePage } from '@/app/components/guide-page';
import { guideConfigs } from '@/app/lib/guides';
import { buildGuide, getMainSections } from '@/app/lib/markdown';

export default function SoftwareEngineeringReference() {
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
