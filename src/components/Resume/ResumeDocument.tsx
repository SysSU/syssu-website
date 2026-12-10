import { Document, Font, Link, Page, Text, View } from '@react-pdf/renderer';
import type {
  ResumeExperienceItem,
  ResumeProjectItem,
  ResumeViewModel,
} from '@/utils/resumeData';
import { splitResumeWord } from '@/utils/resumeHyphenation';
import {
  ApproachSidebarBlock,
  CapabilitiesSidebarBlock,
  ContactSidebarBlock,
  ToolingSidebarBlock,
} from './ResumeSidebar';
import { resumeStyles as styles } from './resumeStyles';

const SECTION_MIN_PRESENCE_AHEAD = 120;

Font.registerHyphenationCallback(splitResumeWord);

interface ResumeDocumentProps {
  readonly resume: ResumeViewModel;
}

interface MainSectionHeaderProps {
  readonly title: string;
  readonly tag: string;
}

function MainSectionHeader({ title, tag }: MainSectionHeaderProps) {
  return (
    <View
      style={styles.mainSectionHeader}
      minPresenceAhead={SECTION_MIN_PRESENCE_AHEAD}
    >
      <Text style={styles.mainSectionTitle}>{title}</Text>
      <Text style={styles.mainSectionTag}>{tag}</Text>
    </View>
  );
}

function ResumeHeader({ resume }: ResumeDocumentProps) {
  return (
    <View style={styles.header}>
      <View style={styles.headerLeft}>
        <Text style={styles.eyebrow}>{resume.eyebrow}</Text>
        <Text style={styles.name}>{resume.displayName}</Text>
        <Text style={styles.headline}>{resume.headline}</Text>
      </View>

      <View style={styles.headerRight}>
        <Text style={styles.experienceBadge}>{resume.experienceBadge}</Text>
        <Text style={styles.headerMetaText}>
          {`${resume.locationLabel}  |  ${resume.availabilityLabel}`}
        </Text>
        {resume.websiteUrl !== null ? (
          <Link src={resume.websiteUrl} style={styles.headerSiteLink}>
            {resume.websiteDisplay}
          </Link>
        ) : (
          <Text style={styles.headerMetaText}>{resume.websiteDisplay}</Text>
        )}
      </View>
    </View>
  );
}

function ExperienceMainBlock({
  experience,
}: {
  readonly experience: readonly ResumeExperienceItem[];
}) {
  if (experience.length === 0) {
    return null;
  }

  return (
    <View style={styles.sectionBlock}>
      <MainSectionHeader title="Experience" tag="Career History" />
      <View style={styles.experienceList}>
        {experience.map((item, index) => {
          const isLast = index === experience.length - 1;
          return (
            <View
              key={`${item.company}-${item.period}-${String(index)}`}
              wrap={false}
              style={isLast ? styles.experienceItemLast : styles.experienceItem}
            >
              <View style={styles.experienceTopRow}>
                <Text style={styles.companyName}>{item.company}</Text>
                <Text
                  style={
                    item.isCurrent
                      ? styles.periodTextCurrent
                      : styles.periodText
                  }
                >
                  {item.period}
                </Text>
              </View>
              <Text style={styles.primaryRole}>{item.primaryRole}</Text>
              {item.secondaryRole !== undefined && (
                <Text style={styles.secondaryRole}>{item.secondaryRole}</Text>
              )}
              <View style={styles.bulletList}>
                {item.highlights.map((highlight, highlightIndex) => (
                  <View
                    key={`${item.company}-highlight-${String(highlightIndex)}`}
                    style={styles.bulletRow}
                  >
                    <Text style={styles.bulletMarker}>-</Text>
                    <Text style={styles.bulletText}>{highlight}</Text>
                  </View>
                ))}
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

function ProjectCard({
  project,
  isLast,
}: {
  readonly project: ResumeProjectItem;
  readonly isLast: boolean;
}) {
  return (
    <View
      wrap={false}
      style={isLast ? styles.projectItemLast : styles.projectItem}
    >
      <View style={styles.projectHeader}>
        <Text style={styles.projectTitle}>{project.title}</Text>
        {project.repoUrl !== null && project.repoDisplay.length > 0 && (
          <Link src={project.repoUrl} style={styles.projectRepoLink}>
            {project.repoDisplay}
          </Link>
        )}
      </View>
      <Text style={styles.projectSummary}>{project.summary}</Text>
      <View style={styles.bulletList}>
        {project.highlights.map((highlight, highlightIndex) => (
          <View
            key={`${project.title}-highlight-${String(highlightIndex)}`}
            style={styles.bulletRow}
          >
            <Text style={styles.bulletMarker}>-</Text>
            <Text style={styles.bulletText}>{highlight}</Text>
          </View>
        ))}
      </View>
      <View style={styles.projectFooterRow}>
        <View style={styles.tagList}>
          {project.tags.map((tag, tagIndex) => (
            <Text
              key={`${project.title}-tag-${tag}-${String(tagIndex)}`}
              style={styles.projectTag}
            >
              {tag}
            </Text>
          ))}
        </View>
        {project.attribution !== undefined && (
          <Text style={styles.projectAttribution}>{project.attribution}</Text>
        )}
      </View>
    </View>
  );
}

function ProjectsMainBlock({
  projects,
}: {
  readonly projects: readonly ResumeProjectItem[];
}) {
  const firstProject = projects.at(0);
  if (firstProject === undefined) {
    return null;
  }

  const remainingProjects = projects.slice(1);
  return (
    <View style={styles.sectionBlock}>
      <View wrap={false} style={styles.sectionBlock}>
        <MainSectionHeader
          title="Selected Projects"
          tag="Public Repositories"
        />
        <ProjectCard
          project={firstProject}
          isLast={remainingProjects.length === 0}
        />
      </View>
      {remainingProjects.length > 0 && (
        <View style={styles.projectList}>
          {remainingProjects.map((project, offset) => (
            <ProjectCard
              key={`${project.indexLabel}-${project.title}-${String(
                offset + 1
              )}`}
              project={project}
              isLast={offset === remainingProjects.length - 1}
            />
          ))}
        </View>
      )}
    </View>
  );
}

export default function ResumeDocument({ resume }: ResumeDocumentProps) {
  return (
    <Document
      title={resume.metadata.title}
      author={resume.metadata.author}
      subject={resume.metadata.subject}
      creator={resume.websiteDisplay}
    >
      <Page size="LETTER" style={styles.page}>
        <View fixed style={styles.topAccentBar}>
          <View style={styles.topAccentLeft} />
          <View style={styles.topAccentCenter} />
          <View style={styles.topAccentRight} />
        </View>
        <View fixed style={styles.sidebarRail} />

        <ResumeHeader resume={resume} />

        <View style={styles.twoColumnBand}>
          <View style={styles.sidebarColumn}>
            <ContactSidebarBlock
              contacts={resume.contacts}
              locationLabel={resume.locationLabel}
            />
            <ToolingSidebarBlock coreTooling={resume.coreTooling} />
            <CapabilitiesSidebarBlock capabilities={resume.capabilities} />
            <ApproachSidebarBlock resume={resume} />
          </View>

          <View style={styles.mainColumn}>
            <View style={styles.sectionBlock}>
              <MainSectionHeader title="Profile" tag="Summary" />
              <Text style={styles.summaryText}>{resume.summary}</Text>
            </View>
            <ExperienceMainBlock experience={resume.experience} />
            <ProjectsMainBlock projects={resume.projects} />
          </View>
        </View>

        <View fixed style={styles.footer}>
          <Text style={styles.footerLeft}>
            {`${resume.displayName}  |  ${resume.websiteDisplay}`}
          </Text>
          <Text
            style={styles.footerRight}
            render={({ pageNumber, totalPages }) =>
              `Page ${String(pageNumber)} of ${String(totalPages)}`
            }
          />
        </View>
      </Page>
    </Document>
  );
}
