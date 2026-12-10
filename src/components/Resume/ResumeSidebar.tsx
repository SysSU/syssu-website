import { Link, Text, View } from '@react-pdf/renderer';
import type { CapabilityItem } from '@data/portfolio';
import type { ResumeContactItem, ResumeViewModel } from '@/utils/resumeData';
import { resumeStyles as styles } from './resumeStyles';

const SECTION_MIN_PRESENCE_AHEAD = 80;

interface SidebarSectionHeaderProps {
  readonly index: string;
  readonly title: string;
}

function SidebarSectionHeader({ index, title }: SidebarSectionHeaderProps) {
  return (
    <View
      style={styles.sidebarSectionHeader}
      minPresenceAhead={SECTION_MIN_PRESENCE_AHEAD}
    >
      <Text style={styles.sectionIndex}>{index}</Text>
      <Text style={styles.sidebarSectionTitle}>{title}</Text>
    </View>
  );
}

export function ContactSidebarBlock({
  contacts,
  locationLabel,
}: {
  readonly contacts: readonly ResumeContactItem[];
  readonly locationLabel: string;
}) {
  return (
    <View style={styles.sectionBlock}>
      <SidebarSectionHeader index="01" title="Contact" />
      <View style={styles.contactItem}>
        <Text style={styles.contactLabel}>Location</Text>
        <Text style={styles.contactPlain}>{locationLabel}</Text>
      </View>
      {contacts.map((contact, index) => (
        <View
          key={`${contact.label}-${contact.displayValue}-${String(index)}`}
          style={styles.contactItem}
        >
          <Text style={styles.contactLabel}>{contact.label}</Text>
          {contact.href !== null ? (
            <Link src={contact.href} style={styles.contactLink}>
              {contact.displayValue}
            </Link>
          ) : (
            <Text style={styles.contactPlain}>{contact.displayValue}</Text>
          )}
        </View>
      ))}
    </View>
  );
}

export function ToolingSidebarBlock({
  coreTooling,
}: {
  readonly coreTooling: readonly string[];
}) {
  if (coreTooling.length === 0) {
    return null;
  }

  return (
    <View style={styles.sectionBlock}>
      <SidebarSectionHeader index="02" title="Core Tooling" />
      <View style={styles.tagList}>
        {coreTooling.map((tool, index) => (
          <Text key={`${tool}-${String(index)}`} style={styles.toolTag}>
            {tool}
          </Text>
        ))}
      </View>
    </View>
  );
}

export function CapabilitiesSidebarBlock({
  capabilities,
}: {
  readonly capabilities: readonly CapabilityItem[];
}) {
  if (capabilities.length === 0) {
    return null;
  }

  return (
    <View style={styles.sectionBlock}>
      <SidebarSectionHeader index="03" title="Capabilities" />
      {capabilities.map((capability, index) => {
        const isLast = index === capabilities.length - 1;
        return (
          <View
            key={`${capability.index}-${capability.title}-${String(index)}`}
            wrap={false}
            style={isLast ? styles.capabilityItemLast : styles.capabilityItem}
          >
            <View style={styles.capabilityHeader}>
              <Text style={styles.capabilityIndex}>{capability.index}</Text>
              <Text style={styles.capabilityTitle}>{capability.title}</Text>
            </View>
            <Text style={styles.capabilityScope}>{capability.scope}</Text>
          </View>
        );
      })}
    </View>
  );
}

export function ApproachSidebarBlock({
  resume,
}: {
  readonly resume: ResumeViewModel;
}) {
  if (resume.approachParagraphs.length === 0) {
    return null;
  }

  return (
    <View style={styles.sectionBlock} wrap={false}>
      <SidebarSectionHeader index="04" title="AI-Assisted QA" />
      <Text style={styles.approachHeading}>{resume.approachHeading}</Text>
      {resume.approachParagraphs.map((paragraph, index) => (
        <Text
          key={`approach-${String(index)}`}
          style={styles.approachParagraph}
        >
          {paragraph}
        </Text>
      ))}
    </View>
  );
}
