import { StyleSheet } from '@react-pdf/renderer';

const COLORS = {
  paper: '#FFFFFF',
  sidebarBg: '#F4F6FA',
  inkPrimary: '#0A0D18',
  inkBody: '#2B3347',
  inkMuted: '#56617D',
  accentEmerald: '#047857',
  accentViolet: '#5B21B6',
  ruleStrong: '#0A0D18',
  ruleMid: '#CBD5E1',
  ruleSoft: '#DDE3EF',
  tagBg: '#FFFFFF',
  tagBorder: '#CBD5E1',
  accentTintBg: '#ECFDF5',
  accentTintBorder: '#A7F3D0',
} as const;

const SIDEBAR_WIDTH = 194;
const TOP_BAR_HEIGHT = 3;
const PAGE_PADDING_TOP = 20;
const PAGE_PADDING_BOTTOM = 36;
const HEADER_PULL_UP = -17;
const HEADER_PADDING_TOP = 18;
const HEADER_PADDING_BOTTOM = 14;
const HEADER_PADDING_X = 24;
const SIDEBAR_PADDING_X = 18;
const MAIN_PADDING_LEFT = 22;
const MAIN_PADDING_RIGHT = 24;
const BAND_PADDING_TOP = 14;
const BAND_PADDING_BOTTOM = 10;
const FOOTER_HEIGHT = 28;
const FOOTER_PADDING_X = 24;

const FONT_NAME = 20;
const FONT_EYEBROW = 7.5;
const FONT_HEADLINE = 9.5;
const FONT_SECTION_LABEL = 7.5;
const FONT_SECTION_TITLE = 11;
const FONT_ITEM_TITLE = 10;
const FONT_SUB_TITLE = 8.5;
const FONT_BODY = 8.5;
const FONT_SMALL = 7.5;
const FONT_TINY = 7;

const LINE_HEIGHT_TIGHT = 1.25;
const LINE_HEIGHT_BODY = 1.42;
const LETTER_SPACING_LABEL = 0.8;
const LETTER_SPACING_EYEBROW = 0.6;

const SPACE_2 = 2;
const SPACE_3 = 3;
const SPACE_4 = 4;
const SPACE_5 = 5;
const SPACE_6 = 6;
const SPACE_8 = 8;
const SPACE_10 = 10;
const SPACE_12 = 12;
const SPACE_14 = 14;
const BORDER_RADIUS_SHARP = 1.5;
const BULLET_WIDTH = 9;

export const resumeStyles = StyleSheet.create({
  page: {
    backgroundColor: COLORS.paper,
    color: COLORS.inkPrimary,
    fontFamily: 'Helvetica',
    fontSize: FONT_BODY,
    paddingTop: PAGE_PADDING_TOP,
    paddingBottom: PAGE_PADDING_BOTTOM,
    position: 'relative',
  },
  topAccentBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: TOP_BAR_HEIGHT,
    flexDirection: 'row',
  },
  topAccentLeft: {
    width: SIDEBAR_WIDTH,
    backgroundColor: COLORS.accentEmerald,
  },
  topAccentCenter: {
    flex: 1,
    backgroundColor: COLORS.inkPrimary,
  },
  topAccentRight: {
    width: SIDEBAR_WIDTH,
    backgroundColor: COLORS.accentViolet,
  },
  sidebarRail: {
    position: 'absolute',
    top: TOP_BAR_HEIGHT,
    bottom: FOOTER_HEIGHT,
    left: 0,
    width: SIDEBAR_WIDTH,
    backgroundColor: COLORS.sidebarBg,
    borderRightWidth: 1,
    borderRightColor: COLORS.ruleSoft,
  },
  header: {
    marginTop: HEADER_PULL_UP,
    backgroundColor: COLORS.paper,
    paddingTop: HEADER_PADDING_TOP,
    paddingBottom: HEADER_PADDING_BOTTOM,
    paddingHorizontal: HEADER_PADDING_X,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.ruleMid,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    gap: SPACE_12,
  },
  headerLeft: {
    flex: 1,
  },
  eyebrow: {
    fontFamily: 'Courier-Bold',
    fontSize: FONT_EYEBROW,
    letterSpacing: LETTER_SPACING_EYEBROW,
    color: COLORS.accentEmerald,
    textTransform: 'uppercase',
    marginBottom: SPACE_4,
  },
  name: {
    fontFamily: 'Helvetica-Bold',
    fontSize: FONT_NAME,
    color: COLORS.inkPrimary,
    lineHeight: LINE_HEIGHT_TIGHT,
    marginBottom: SPACE_3,
  },
  headline: {
    fontFamily: 'Helvetica',
    fontSize: FONT_HEADLINE,
    color: COLORS.inkBody,
  },
  headerRight: {
    alignItems: 'flex-end',
    gap: SPACE_4,
  },
  experienceBadge: {
    backgroundColor: COLORS.accentTintBg,
    borderWidth: 1,
    borderColor: COLORS.accentTintBorder,
    borderRadius: BORDER_RADIUS_SHARP,
    paddingVertical: SPACE_2,
    paddingHorizontal: SPACE_6,
    fontFamily: 'Courier-Bold',
    fontSize: FONT_SMALL,
    color: COLORS.accentEmerald,
    textTransform: 'uppercase',
  },
  headerMetaText: {
    fontFamily: 'Helvetica',
    fontSize: FONT_SMALL,
    color: COLORS.inkMuted,
  },
  headerSiteLink: {
    fontFamily: 'Courier-Bold',
    fontSize: FONT_SMALL,
    color: COLORS.accentViolet,
    textDecoration: 'none',
  },
  twoColumnBand: {
    flexDirection: 'row',
    width: '100%',
  },
  sidebarColumn: {
    width: SIDEBAR_WIDTH,
    paddingHorizontal: SIDEBAR_PADDING_X,
    paddingTop: BAND_PADDING_TOP,
    paddingBottom: BAND_PADDING_BOTTOM,
    gap: SPACE_14,
  },
  mainColumn: {
    flex: 1,
    paddingLeft: MAIN_PADDING_LEFT,
    paddingRight: MAIN_PADDING_RIGHT,
    paddingTop: BAND_PADDING_TOP,
    paddingBottom: BAND_PADDING_BOTTOM,
    gap: SPACE_12,
  },
  sectionBlock: {
    gap: SPACE_6,
  },
  sidebarSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACE_4,
    paddingBottom: SPACE_3,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.ruleMid,
    marginBottom: SPACE_2,
  },
  mainSectionHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    paddingBottom: SPACE_4,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.ruleStrong,
    marginBottom: SPACE_4,
  },
  sectionIndex: {
    fontFamily: 'Courier-Bold',
    fontSize: FONT_SECTION_LABEL,
    color: COLORS.accentEmerald,
  },
  sidebarSectionTitle: {
    fontFamily: 'Courier-Bold',
    fontSize: FONT_SECTION_LABEL,
    letterSpacing: LETTER_SPACING_LABEL,
    color: COLORS.inkPrimary,
    textTransform: 'uppercase',
  },
  mainSectionTitle: {
    fontFamily: 'Helvetica-Bold',
    fontSize: FONT_SECTION_TITLE,
    color: COLORS.inkPrimary,
    textTransform: 'uppercase',
    letterSpacing: LETTER_SPACING_EYEBROW,
  },
  mainSectionTag: {
    fontFamily: 'Courier-Bold',
    fontSize: FONT_TINY,
    color: COLORS.accentEmerald,
    letterSpacing: LETTER_SPACING_EYEBROW,
    textTransform: 'uppercase',
  },
  contactItem: {
    gap: 1,
    marginBottom: SPACE_4,
  },
  contactLabel: {
    fontFamily: 'Courier-Bold',
    fontSize: FONT_TINY,
    color: COLORS.inkMuted,
    textTransform: 'uppercase',
  },
  contactLink: {
    fontFamily: 'Helvetica',
    fontSize: FONT_SMALL,
    color: COLORS.accentViolet,
    textDecoration: 'none',
  },
  contactPlain: {
    fontFamily: 'Helvetica',
    fontSize: FONT_SMALL,
    color: COLORS.inkBody,
  },
  tagList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACE_4,
  },
  toolTag: {
    backgroundColor: COLORS.tagBg,
    borderWidth: 1,
    borderColor: COLORS.tagBorder,
    borderRadius: BORDER_RADIUS_SHARP,
    paddingVertical: SPACE_2,
    paddingHorizontal: SPACE_5,
    fontFamily: 'Courier-Bold',
    fontSize: FONT_TINY,
    color: COLORS.inkPrimary,
  },
  capabilityItem: {
    paddingBottom: SPACE_6,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.ruleSoft,
    gap: SPACE_2,
  },
  capabilityItemLast: {
    gap: SPACE_2,
  },
  capabilityHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: SPACE_4,
  },
  capabilityIndex: {
    fontFamily: 'Courier-Bold',
    fontSize: FONT_TINY,
    color: COLORS.accentEmerald,
  },
  capabilityTitle: {
    fontFamily: 'Helvetica-Bold',
    fontSize: FONT_SUB_TITLE,
    color: COLORS.inkPrimary,
  },
  capabilityScope: {
    fontFamily: 'Helvetica',
    fontSize: FONT_SMALL,
    color: COLORS.inkBody,
    lineHeight: LINE_HEIGHT_BODY,
  },
  summaryText: {
    fontFamily: 'Helvetica',
    fontSize: FONT_BODY,
    color: COLORS.inkBody,
    lineHeight: LINE_HEIGHT_BODY,
  },
  experienceList: {
    gap: SPACE_10,
  },
  experienceItem: {
    paddingBottom: SPACE_8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.ruleSoft,
    gap: SPACE_3,
  },
  experienceItemLast: {
    gap: SPACE_3,
  },
  experienceTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    gap: SPACE_8,
  },
  companyName: {
    fontFamily: 'Helvetica-Bold',
    fontSize: FONT_ITEM_TITLE,
    color: COLORS.inkPrimary,
  },
  periodText: {
    fontFamily: 'Courier-Bold',
    fontSize: FONT_TINY,
    color: COLORS.inkMuted,
  },
  periodTextCurrent: {
    fontFamily: 'Courier-Bold',
    fontSize: FONT_TINY,
    color: COLORS.accentEmerald,
  },
  primaryRole: {
    fontFamily: 'Helvetica-Bold',
    fontSize: FONT_SUB_TITLE,
    color: COLORS.accentViolet,
  },
  secondaryRole: {
    fontFamily: 'Helvetica-Oblique',
    fontSize: FONT_SMALL,
    color: COLORS.inkMuted,
  },
  bulletList: {
    gap: SPACE_2,
    marginTop: SPACE_2,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  bulletMarker: {
    width: BULLET_WIDTH,
    fontFamily: 'Courier-Bold',
    fontSize: FONT_BODY,
    color: COLORS.accentEmerald,
  },
  bulletText: {
    flex: 1,
    fontFamily: 'Helvetica',
    fontSize: FONT_BODY,
    color: COLORS.inkBody,
    lineHeight: LINE_HEIGHT_BODY,
  },
  approachHeading: {
    fontFamily: 'Helvetica-Bold',
    fontSize: FONT_SUB_TITLE,
    color: COLORS.inkPrimary,
    lineHeight: LINE_HEIGHT_TIGHT,
    marginBottom: SPACE_2,
  },
  approachParagraph: {
    fontFamily: 'Helvetica',
    fontSize: FONT_SMALL,
    color: COLORS.inkBody,
    lineHeight: LINE_HEIGHT_BODY,
    marginBottom: SPACE_5,
  },
  projectList: {
    gap: SPACE_10,
  },
  projectItem: {
    paddingBottom: SPACE_8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.ruleSoft,
    gap: SPACE_3,
  },
  projectItemLast: {
    gap: SPACE_3,
  },
  projectHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    flexWrap: 'wrap',
    columnGap: SPACE_10,
    rowGap: SPACE_2,
  },
  projectTitle: {
    fontFamily: 'Helvetica-Bold',
    fontSize: FONT_ITEM_TITLE,
    color: COLORS.inkPrimary,
  },
  projectRepoLink: {
    fontFamily: 'Courier',
    fontSize: FONT_TINY,
    color: COLORS.accentViolet,
    textDecoration: 'none',
  },
  projectSummary: {
    fontFamily: 'Helvetica',
    fontSize: FONT_BODY,
    color: COLORS.inkBody,
    lineHeight: LINE_HEIGHT_BODY,
  },
  projectFooterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: SPACE_4,
    marginTop: SPACE_2,
  },
  projectTag: {
    backgroundColor: COLORS.sidebarBg,
    borderWidth: 1,
    borderColor: COLORS.ruleSoft,
    borderRadius: BORDER_RADIUS_SHARP,
    paddingVertical: 1,
    paddingHorizontal: SPACE_4,
    fontFamily: 'Courier',
    fontSize: FONT_TINY,
    color: COLORS.inkMuted,
  },
  projectAttribution: {
    fontFamily: 'Helvetica-Oblique',
    fontSize: FONT_TINY,
    color: COLORS.inkMuted,
  },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: FOOTER_HEIGHT,
    backgroundColor: COLORS.paper,
    borderTopWidth: 1,
    borderTopColor: COLORS.ruleSoft,
    paddingHorizontal: FOOTER_PADDING_X,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footerLeft: {
    fontFamily: 'Courier',
    fontSize: FONT_TINY,
    color: COLORS.inkMuted,
  },
  footerRight: {
    fontFamily: 'Courier-Bold',
    fontSize: FONT_TINY,
    color: COLORS.inkMuted,
  },
});
