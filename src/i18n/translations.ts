import type { Locale } from '../types/drops';

export interface TranslationDict {
  brandTitle: string;
  brandSubtitle: string;
  pageTitle: string;
  pageSubtitle: string;
  navHome: string;
  navDropDb: string;
  navHeroesCodex: string;
  navRankings: string;
  navCalculator: string;
  navSkinGallery: string;
  navOfficialSite: string;
  navDiscordOfficial: string;
  navDiscordVn: string;
  navFacebookGroup: string;
  navFragments: string;
  navHeroes: string;
  navEquipment: string;
  navProps: string;
  navStudio: string;
  navModApk: string;
  navSectionMain: string;
  navSectionCategories: string;
  navSectionTools: string;
  statSectionTab: string;
  modeAllTitle: string;
  modeAllDesc: string;
  modeNormalTitle: string;
  modeNormalDesc: string;
  modeHardTitle: string;
  modeHardDesc: string;
  modeSssTitle: string;
  modeSssDesc: string;
  clickToFilter: string;
  activeFilter: string;
  stagesUnit: string;
  itemsUnit: string;
  searchPlaceholder: string;
  clearSearch: string;
  resultsSectionTab: string;
  catFragments: string;
  catHeroes: string;
  catEquipment: string;
  catProps: string;
  catAll: string;
  sortStarDesc: string;
  sortStagesDesc: string;
  sortNameAsc: string;
  includeBonus: string;
  viewGrid: string;
  viewList: string;
  fragTag: string;
  heroTag: string;
  equipTag: string;
  propTag: string;
  diamondTag: string;
  goldTag: string;
  noResultsTitle: string;
  noResultsDesc: string;
  resetFilters: string;
  loadingEngine: string;
  loadingSub: string;
  drawerStagesTitle: string;
  drawerCopyList: string;
  drawerCopied: string;
  drawerClose: string;
  drawerStageDrops: string;
  drawerFirstClear: string;
  drawerFarmableDrop: string;
  drawerReqLv: string;
  drawerEnemyLv: string;
  drawerRunsPerDay: string;
  drawerStamina: string;
  drawerGold: string;
  drawerStageWord: string;
  drawerTapToExpand: string;
  footerNote: string;
  footerAuthor: string;
  themeToLight: string;
  themeToNight: string;
  openMenu: string;
  pagePrev: string;
  pageNext: string;
  pageFirst: string;
  pageLast: string;
  pageOf: string;
  perPage: string;
  showingRange: string;
  rankTitle: string;
  rankSubtitle: string;
  rankAllServers: string;
  rankSearchPlaceholder: string;
  rankLeaderAll: string;
  rankSortPower: string;
  rankSortLevel: string;
  rankSortVip: string;
  rankPlayers: string;
  rankActive24h: string;
  rankOnline: string;
  rankMaintenance: string;
  rankUpdatedAt: string;
  rankRefresh: string;
  rankCombatPower: string;
  rankEmpty: string;
  rankTopSection: string;
  rankBoardSection: string;
  rankExpandServers: string;
  rankCollapseServers: string;
  calcTitle: string;
  calcSubtitle: string;
  calcTabEvolve: string;
  calcTabAdvance: string;
  calcTabRefine: string;
  calcTabOrigin: string;
  calcTotalLabel: string;
  calcRefineStonesCol: string;
  calcMagicUnlockLabel: string;
  calcMagicOrderNote: string;
  calcEquip7Title: string;
  calcFodderGoldNote: string;
  calcEvolveCrystalCol: string;
  calcEvolveCopiesCol: string;
  calcEvolveServerNote: string;
  calcLevelCol: string;
  calcBonusCol: string;
  calcFrom: string;
  calcTo: string;
  calcStar: string;
  calcBreakthrough: string;
  calcTotalGold: string;
  calcTotalSteps: string;
  calcLvCap: string;
  calcGrowth: string;
  calcStarCopies: string;
  calcStepCol: string;
  calcGoldCol: string;
  calcNoteCol: string;
  calcAdvanceNote: string;
  calcHeroStarTier: string;
  calcMaxRank: string;
  calcRawFodder: string;
  calcDirectMaterials: string;
  calcDirectNone: string;
  calcMaterialCol: string;
  calcRawCardsCol: string;
  calcHeroLevelMode: string;
  calcEquipLevelMode: string;
  calcExpCurve: string;
  calcEquipType: string;
  calcEquipWeapon: string;
  calcEquipArmor: string;
  calcEquipAccessory: string;
  calcTotalExp: string;
  calcLevelsGained: string;
  calcCombineGold: string;
  calcDecomposeStones: string;
  calcGuildMode: string;
  calcMagicMode: string;
  calcContribution: string;
  calcGuildFund: string;
  calcMagicStones: string;
  calcReqPlayerLv: string;
  calcStatBonus: string;
  calcTalent: string;
  calcGuildSkill: string;
  calcPresets: string;
  calcBreakdown: string;
  calcCardsUnit: string;
  heroesTitle: string;
  heroesSubtitle: string;
  heroesSectionTab: string;
  heroesUnit: string;
  heroesSearchPlaceholder: string;
  heroesEmptyTitle: string;
  heroesEmptyDesc: string;
  heroCareerAll: string;
  heroCareerAttack: string;
  heroCareerMagic: string;
  heroCareerDefense: string;
  heroCareerPower: string;
  heroCareerOther: string;
  heroSortHp: string;
  heroSortAtk: string;
  heroSortDef: string;
  heroSortMp: string;
  heroAwakenShort: string;
  heroFateShort: string;
  heroFormsLabel: string;
  heroEvolveLabel: string;
  heroDetailHint: string;
  heroCopyInfo: string;
  heroSecStats: string;
  heroSecSkills: string;
  heroSecAwaken: string;
  heroSecFate: string;
  heroSkillUltimate: string;
  heroSkillTalent: string;
  heroSkillNormal: string;
  heroSkillChance: string;
  heroNoAwaken: string;
  heroNoFate: string;
  heroAwakenTypeAura: string;
  heroAwakenTypeTrigger: string;
  heroAwakenTypePassive: string;
  heroFateEquipTag: string;
  heroFateHeroTag: string;
  heroFateEquipPrefix: string;
  heroFateDeployPrefix: string;
  heroSkillTypeHeal: string;
  heroSkillTypeBuff: string;
  heroSkillTypeControl: string;
  heroScaleMagic: string;
  heroScaleAtk: string;
  heroScope1: string;
  heroScope2: string;
  heroScope3: string;
  heroScope4: string;
  heroScope5: string;
  heroScope6: string;
  heroScope7: string;
  heroScope7Ally: string;
  heroScope8: string;
  heroScope9: string;
  heroScope9Ally: string;
  heroScope10: string;
  heroScope11: string;
  heroScope12: string;
  heroScope12Ally: string;
  heroScope12Enemy: string;
  heroScope13: string;
  heroScope14: string;
  heroScope15: string;
  heroScope16: string;
  heroScope17: string;
  heroScope18: string;
  skinsTitle: string;
  skinsSubtitle: string;
  skinsSectionTab: string;
  skinsUnit: string;
  skinsColCustom: string;
  skinsColAlternate: string;
  skinsBadgeCustom: string;
  skinsBadgeAlternate: string;
  skinsSearchPlaceholder: string;
  skinsEmptyTitle: string;
  skinsEmptyDesc: string;
  skinsPreviewBtn: string;
  skinsDownloadBig: string;
  skinsDownloadFace: string;
  skinsDownloaded: string;
  skinsFullBodyLabel: string;
  skinsAvatarLabel: string;
  skinsGuideTitle: string;
  skinsGuideDesc: string;
  skinsStudioBannerTitle: string;
  skinsStudioBannerDesc: string;
  skinsOpenStudioCta: string;
  skinsOpenApkCta: string;
  skinsSortNewest: string;
  skinsSortNameDesc: string;
  notifTitle: string;
  notifUnread: string;
  notifRead: string;
  notifMarkAllRead: string;
  notifMarkRead: string;
  notifMarkUnread: string;
  notifEmpty: string;
}

export const TRANSLATIONS: Record<Locale, TranslationDict> = {
  en: {
    brandTitle: 'MagicDB',
    brandSubtitle: 'MagicOnline Drop Database',
    pageTitle: 'Stage Drop Lookup',
    pageSubtitle: 'Search every hero fragment, hero card, equipment, and material across Normal, Hard/Elite, and Nightmare (SSS).',
    navHome: 'Drop Overview',
    navDropDb: 'Stage Drops',
    navHeroesCodex: 'Hero Info',
    navRankings: 'Rankings',
    navCalculator: 'Upgrade Calculator',
    navSkinGallery: 'Skin Gallery',
    navOfficialSite: 'Official Website',
    navDiscordOfficial: 'Official Discord',
    navDiscordVn: 'Vietnam Discord',
    navFacebookGroup: 'Facebook Group',
    navFragments: 'Hero Fragments',
    navHeroes: 'Hero Cards',
    navEquipment: 'Equipment',
    navProps: 'Props & Materials',
    navStudio: 'Mod Game (PC)',
    navModApk: 'Mod Game (APK)',
    navSectionMain: 'Database',
    navSectionCategories: 'Quick Filters',
    navSectionTools: 'Community',
    statSectionTab: 'Campaign Overview',
    modeAllTitle: 'All Modes',
    modeAllDesc: 'Every campaign stage indexed',
    modeNormalTitle: 'Normal',
    modeNormalDesc: 'Ch.1–66 · Low AP · High runs',
    modeHardTitle: 'Hard / Elite',
    modeHardDesc: 'Ch.1–66 · 5★/6★ shards & equips',
    modeSssTitle: 'Nightmare (SSS)',
    modeSssDesc: 'Ch.1–66 · 6★/7★ endgame shards',
    clickToFilter: 'Click to filter',
    activeFilter: 'Selected',
    stagesUnit: 'stages',
    itemsUnit: 'items',
    searchPlaceholder: 'Search hero, item, or ID (e.g. Gildarts, Jellal, Natsu, 10610012)...',
    clearSearch: 'Clear search',
    resultsSectionTab: 'Droppable Items',
    catFragments: 'Hero Fragments',
    catHeroes: 'Hero Cards',
    catEquipment: 'Equipment',
    catProps: 'Props',
    catAll: 'All',
    sortStarDesc: 'Star (High → Low)',
    sortStagesDesc: 'Most Stages',
    sortNameAsc: 'Name (A → Z)',
    includeBonus: 'Include 1st-clear bonus',
    viewGrid: 'Grid view',
    viewList: 'List view',
    fragTag: 'FRAG',
    heroTag: 'HERO',
    equipTag: 'EQUIP',
    propTag: 'PROP',
    diamondTag: 'GEM',
    goldTag: 'GOLD',
    noResultsTitle: 'No matching drops found',
    noResultsDesc: 'Try clearing a star filter, switching campaign difficulty, or searching another name.',
    resetFilters: 'Reset filters',
    loadingEngine: 'Loading database...',
    loadingSub: 'Please wait a moment',
    drawerStagesTitle: 'Drop Locations',
    drawerCopyList: 'Copy List',
    drawerCopied: 'Copied!',
    drawerClose: 'Close',
    drawerStageDrops: 'All Stage Drops (Box 1–4)',
    drawerFirstClear: '1st-Clear Bonus',
    drawerFarmableDrop: 'Stage Drop',
    drawerReqLv: 'Req Lv.',
    drawerEnemyLv: 'Enemy Lv.',
    drawerRunsPerDay: 'runs/day',
    drawerStamina: 'AP',
    drawerGold: 'Gold',
    drawerStageWord: 'Stage',
    drawerTapToExpand: 'Tap any stage to inspect all drops',
    footerNote: 'MagicDB — Community stage drop database for MagicOnline',
    footerAuthor: 'from Du0ngVanBa0 with love ♥',
    themeToLight: 'Switch to Light theme',
    themeToNight: 'Switch to Night theme',
    openMenu: 'Open navigation menu',
    pagePrev: 'Previous page',
    pageNext: 'Next page',
    pageFirst: 'First page',
    pageLast: 'Last page',
    pageOf: 'of',
    perPage: '/ page',
    showingRange: 'Showing',
    rankTitle: 'Strongest Mages Rankings',
    rankSubtitle: 'Top players by total team combat power across all MagicOnline servers.',
    rankAllServers: 'All Servers',
    rankSearchPlaceholder: 'Search player or leader name...',
    rankLeaderAll: 'All Leaders',
    rankSortPower: 'Combat Power',
    rankSortLevel: 'Level (High → Low)',
    rankSortVip: 'VIP (High → Low)',
    rankPlayers: 'Players',
    rankActive24h: 'Active 24h',
    rankOnline: 'Online',
    rankMaintenance: 'Maintenance',
    rankUpdatedAt: 'Updated',
    rankRefresh: 'Refresh',
    rankCombatPower: 'Combat Power',
    rankEmpty: 'No matching players found on this leaderboard.',
    rankTopSection: 'Top 3 Podium',
    rankBoardSection: 'Leaderboard',
    rankExpandServers: 'Expand',
    rankCollapseServers: 'Collapse',
    calcTitle: 'Upgrade Resource Calculator',
    calcSubtitle: 'Exact in-game costs for Advance, Equipment Refine & 7★ Magic Skills, Evolve, and Second Origin.',
    calcTabEvolve: 'Evolve',
    calcTabAdvance: 'Advance',
    calcTabRefine: 'Refine',
    calcTabOrigin: 'Second Origin',
    calcTotalLabel: 'Total',
    calcRefineStonesCol: 'Refining Stone',
    calcMagicUnlockLabel: '7★ Magic Unlocks',
    calcMagicOrderNote: 'Unlock order in game: Magic 5 → 4 → 3 → 2 → 1. Only the latest unlocked Magic skill is active.',
    calcEquip7Title: '7★ Equipment Stats & Magic Skills (Unlocked after Refine +9)',
    calcFodderGoldNote: 'Plus Gold to build R3/R4/R5 fodder cards',
    calcEvolveCrystalCol: 'Evolution Crystal',
    calcEvolveCopiesCol: 'Same-Hero Copies',
    calcEvolveServerNote: '',
    calcLevelCol: 'Level',
    calcBonusCol: 'Bonus',
    calcFrom: 'From',
    calcTo: 'To',
    calcStar: 'Star',
    calcBreakthrough: 'Stage',
    calcTotalGold: 'Gold',
    calcTotalSteps: 'Total Steps',
    calcLvCap: 'Level Cap',
    calcGrowth: 'Stat Growth',
    calcStarCopies: 'Star-up Material Cards',
    calcStepCol: 'Step',
    calcGoldCol: 'Gold',
    calcNoteCol: 'Effect',
    calcAdvanceNote: 'Star-up note: Advancing to the next star halves current Advance rank (floor(rank / 2)).',
    calcHeroStarTier: 'Hero Star Tier',
    calcMaxRank: 'Max Advance',
    calcRawFodder: 'Total Raw Fodder Cards',
    calcDirectMaterials: 'Direct Fodder Needed',
    calcDirectNone: 'Gold only (no card)',
    calcMaterialCol: 'Required Material',
    calcRawCardsCol: 'Raw Cards',
    calcHeroLevelMode: 'Hero Level',
    calcEquipLevelMode: 'Equipment Level',
    calcExpCurve: 'Hero EXP Tier',
    calcEquipType: 'Equipment Slot',
    calcEquipWeapon: 'Weapon',
    calcEquipArmor: 'Armor',
    calcEquipAccessory: 'Accessory',
    calcTotalExp: 'Total EXP Needed',
    calcLevelsGained: 'Levels Gained',
    calcCombineGold: 'Combine Gold',
    calcDecomposeStones: 'Decompose Stones',
    calcGuildMode: 'Guild Skills',
    calcMagicMode: 'Magic Talents',
    calcContribution: 'Guild Contribution',
    calcGuildFund: 'Guild Fund',
    calcMagicStones: 'Magic Stone',
    calcReqPlayerLv: 'Req. Player Level',
    calcStatBonus: 'Total Stat Bonus',
    calcTalent: 'Magic Talent',
    calcGuildSkill: 'Guild Skill',
    calcPresets: 'Quick Presets',
    calcBreakdown: 'Step-by-Step Breakdown',
    calcCardsUnit: 'cards',
    heroesTitle: 'Hero Codex & Skills',
    heroesSubtitle: 'Inspect base stats, growth, Ultimate/Talent/Normal skills, Awaken passives (1–10), and Fate bonds for every hero.',
    heroesSectionTab: 'Hero Roster',
    heroesUnit: 'heroes',
    heroesSearchPlaceholder: 'Search hero, skill, Awaken, Fate bond, or ID...',
    heroesEmptyTitle: 'No matching heroes found',
    heroesEmptyDesc: 'Try clearing the star or career filter, or searching a different keyword.',
    heroCareerAll: 'All Careers',
    heroCareerAttack: 'Attack',
    heroCareerMagic: 'Magic',
    heroCareerDefense: 'Defense',
    heroCareerPower: 'Power',
    heroCareerOther: 'Other',
    heroSortHp: 'HP (High → Low)',
    heroSortAtk: 'ATK (High → Low)',
    heroSortDef: 'DEF (High → Low)',
    heroSortMp: 'Magic (High → Low)',
    heroAwakenShort: 'Awaken',
    heroFateShort: 'Fate',
    heroFormsLabel: 'Star Forms',
    heroEvolveLabel: 'Evolve',
    heroDetailHint: 'Full stats, skills, Awaken & Fate bonds',
    heroCopyInfo: 'Copy Info',
    heroSecStats: 'Base Stats & Growth',
    heroSecSkills: 'Skills',
    heroSecAwaken: 'Awaken Passives',
    heroSecFate: 'Fate Bonds',
    heroSkillUltimate: 'Ultimate',
    heroSkillTalent: 'Talent',
    heroSkillNormal: 'Normal',
    heroSkillChance: 'Trigger',
    heroNoAwaken: 'This hero has no Awaken passives.',
    heroNoFate: 'This hero has no Fate bonds.',
    heroAwakenTypeAura: 'Team Aura',
    heroAwakenTypeTrigger: 'Battle Trigger',
    heroAwakenTypePassive: 'Passive Stat',
    heroFateEquipTag: 'Equip',
    heroFateHeroTag: 'Hero',
    heroFateEquipPrefix: 'Equip',
    heroFateDeployPrefix: 'Deploy with',
    heroSkillTypeHeal: 'Heal',
    heroSkillTypeBuff: 'Buff',
    heroSkillTypeControl: 'Control',
    heroScaleMagic: 'Magic',
    heroScaleAtk: 'ATK',
    heroScope1: 'Single Target',
    heroScope2: 'Random 1 Target',
    heroScope3: 'Front Row Random',
    heroScope4: 'Back Row Random',
    heroScope5: 'Lowest HP',
    heroScope6: 'Random 2 Targets',
    heroScope7: 'Random 3 Targets',
    heroScope7Ally: '3 Allies',
    heroScope8: 'Back Row',
    heroScope9: 'Front Row',
    heroScope9Ally: 'Front Row Allies',
    heroScope10: 'Vertical Column',
    heroScope11: 'Lowest HP (2 Targets)',
    heroScope12: 'All Targets',
    heroScope12Ally: 'All Allies',
    heroScope12Enemy: 'All Enemies',
    heroScope13: 'All Male Targets',
    heroScope14: 'All Female Targets',
    heroScope15: 'Self',
    heroScope16: 'Same-Column Allies',
    heroScope17: 'Allies',
    heroScope18: 'Back Row First',
    skinsTitle: 'Mod Skin Reference Gallery',
    skinsSubtitle: 'Browse Du0ngVanBa0 custom modded skins and alternate hero illustrations. Download crisp PNGs in one click to customize your game with Asset Studio.',
    skinsSectionTab: 'Reference Library',
    skinsUnit: 'skins',
    skinsColCustom: 'Du0ngVanBa0 Mod',
    skinsColAlternate: 'Alternate Art',
    skinsBadgeCustom: 'MOD',
    skinsBadgeAlternate: 'ALT',
    skinsSearchPlaceholder: 'Search hero name or filename (e.g. Natsu, Erza, nazi6)...',
    skinsEmptyTitle: 'No matching skins found',
    skinsEmptyDesc: 'Try switching collections or searching another hero name.',
    skinsPreviewBtn: 'Preview',
    skinsDownloadBig: 'Download Full Body (.png)',
    skinsDownloadFace: 'Download Avatar (.png)',
    skinsDownloaded: 'Downloaded!',
    skinsFullBodyLabel: 'Full Body',
    skinsAvatarLabel: 'Squad Avatar',
    skinsGuideTitle: 'How to apply this skin',
    skinsGuideDesc: 'Download the PNG above, open MagicOnline Asset Studio on PC, select the hero in the Assets tab, drag & drop the PNG onto the editor canvas, click Save, and export your signed APK.',
    skinsStudioBannerTitle: 'Ready to mod skins into your game?',
    skinsStudioBannerDesc: 'Pick any reference PNG below and apply it in seconds with MagicOnline Asset Studio (PC) — 1:1 live preview, built-in cropper, and 1-click APK export.',
    skinsOpenStudioCta: 'Mod Game (PC)',
    skinsOpenApkCta: 'Mod Game (APK)',
    skinsSortNewest: 'New → Old',
    skinsSortNameDesc: 'Name (Z → A)',
    notifTitle: 'Notifications',
    notifUnread: 'Unread',
    notifRead: 'Read',
    notifMarkAllRead: 'Mark all read',
    notifMarkRead: 'Mark read',
    notifMarkUnread: 'Mark unread',
    notifEmpty: 'No notifications yet.',
  },
  vi: {
    brandTitle: 'MagicDB',
    brandSubtitle: 'Tra Cứu Rớt Ải MagicOnline',
    pageTitle: 'Tra Cứu Rớt Ải',
    pageSubtitle: 'Tra cứu toàn bộ mảnh tướng, tướng nguyên con, trang bị và nguyên liệu trên tất cả ải Normal, Hard/Elite và Ác Mộng (SSS).',
    navHome: 'Tổng Quan',
    navDropDb: 'Tra Cứu Rớt Ải',
    navHeroesCodex: 'Thông Tin Tướng',
    navRankings: 'Bảng Xếp Hạng',
    navCalculator: 'Tính Tài Nguyên',
    navSkinGallery: 'Kho Ảnh Mod',
    navOfficialSite: 'Trang Chủ Game',
    navDiscordOfficial: 'Discord Chính Thức',
    navDiscordVn: 'Discord Cộng Đồng VN',
    navFacebookGroup: 'Nhóm Facebook',
    navFragments: 'Mảnh Tướng',
    navHeroes: 'Tướng Nguyên Con',
    navEquipment: 'Trang Bị',
    navProps: 'Đạo Cụ & Nguyên Liệu',
    navStudio: 'Mod Game (PC)',
    navModApk: 'Mod Game (APK)',
    navSectionMain: 'Cơ Sở Dữ Liệu',
    navSectionCategories: 'Lọc Nhanh',
    navSectionTools: 'Cộng Đồng',
    statSectionTab: 'Thống Kê Chế Độ Ải',
    modeAllTitle: 'Tất Cả Chế Độ',
    modeAllDesc: 'Toàn bộ ải cốt truyện trong game',
    modeNormalTitle: 'Normal (Thường)',
    modeNormalDesc: 'Ch.1–66 · Ít thể lực · Nhiều lượt',
    modeHardTitle: 'Hard / Elite',
    modeHardDesc: 'Ch.1–66 · Mảnh 5★/6★ & trang bị',
    modeSssTitle: 'Nightmare (SSS)',
    modeSssDesc: 'Ch.1–66 · Mảnh 6★/7★ cuối game',
    clickToFilter: 'Bấm để lọc',
    activeFilter: 'Đang chọn',
    stagesUnit: 'ải',
    itemsUnit: 'mục',
    searchPlaceholder: 'Tìm tên tướng, vật phẩm hoặc ID (VD: Gildarts, Jellal, Natsu, 10610012)...',
    clearSearch: 'Xóa từ khóa',
    resultsSectionTab: 'Vật Phẩm Rớt Ải',
    catFragments: 'Mảnh tướng',
    catHeroes: 'Tướng nguyên con',
    catEquipment: 'Trang bị',
    catProps: 'Đạo cụ',
    catAll: 'Tất cả',
    sortStarDesc: 'Sao (Cao → Thấp)',
    sortStagesDesc: 'Nhiều ải nhất',
    sortNameAsc: 'Tên (A → Z)',
    includeBonus: 'Gồm thưởng lần đầu',
    viewGrid: 'Dạng lưới',
    viewList: 'Dạng danh sách',
    fragTag: 'MẢNH',
    heroTag: 'TƯỚNG',
    equipTag: 'TRANG BỊ',
    propTag: 'ĐẠO CỤ',
    diamondTag: 'KC',
    goldTag: 'GOLD',
    noResultsTitle: 'Không tìm thấy vật phẩm phù hợp',
    noResultsDesc: 'Hãy thử bỏ bớt bộ lọc sao, đổi chế độ chơi hoặc tìm bằng từ khóa khác.',
    resetFilters: 'Đặt lại bộ lọc',
    loadingEngine: 'Đang tải dữ liệu...',
    loadingSub: 'Vui lòng chờ trong giây lát',
    drawerStagesTitle: 'Danh Sách Ải Rớt',
    drawerCopyList: 'Sao chép DS',
    drawerCopied: 'Đã sao chép!',
    drawerClose: 'Đóng',
    drawerStageDrops: 'Toàn Bộ Rớt Trong Ải (Box 1–4)',
    drawerFirstClear: 'Thưởng lần đầu',
    drawerFarmableDrop: 'Rớt ải',
    drawerReqLv: 'YC Lv.',
    drawerEnemyLv: 'Quái Lv.',
    drawerRunsPerDay: 'lượt/ngày',
    drawerStamina: 'TL',
    drawerGold: 'Gold',
    drawerStageWord: 'Ải',
    drawerTapToExpand: 'Bấm vào từng ải để xem toàn bộ vật phẩm rớt',
    footerNote: 'MagicDB — Cơ sở dữ liệu tra cứu rớt ải cho cộng đồng MagicOnline',
    footerAuthor: 'from Du0ngVanBa0 with love ♥',
    themeToLight: 'Chuyển giao diện Sáng',
    themeToNight: 'Chuyển giao diện Tối',
    openMenu: 'Mở thanh điều hướng',
    pagePrev: 'Trang trước',
    pageNext: 'Trang sau',
    pageFirst: 'Trang đầu',
    pageLast: 'Trang cuối',
    pageOf: '/',
    perPage: '/ trang',
    showingRange: 'Hiển thị',
    rankTitle: 'Bảng Xếp Hạng Lực Chiến',
    rankSubtitle: 'Top pháp sư mạnh nhất theo tổng lực chiến đội hình trên tất cả các máy chủ MagicOnline.',
    rankAllServers: 'Liên Server',
    rankSearchPlaceholder: 'Tìm tên người chơi hoặc tướng dẫn đầu...',
    rankLeaderAll: 'Tất cả Leader',
    rankSortPower: 'Lực Chiến',
    rankSortLevel: 'Cấp Độ (Cao → Thấp)',
    rankSortVip: 'VIP (Cao → Thấp)',
    rankPlayers: 'Người chơi',
    rankActive24h: 'Hoạt động 24h',
    rankOnline: 'Đang mở',
    rankMaintenance: 'Bảo trì',
    rankUpdatedAt: 'Cập nhật',
    rankRefresh: 'Làm mới',
    rankCombatPower: 'Lực chiến',
    rankEmpty: 'Không tìm thấy người chơi phù hợp trên bảng xếp hạng.',
    rankTopSection: 'Top 3 Dẫn Đầu',
    rankBoardSection: 'Bảng Xếp Hạng',
    rankExpandServers: 'Mở rộng',
    rankCollapseServers: 'Thu gọn',
    calcTitle: 'Tính Toán Tài Nguyên Nâng Cấp',
    calcSubtitle: 'Bảng tính tài nguyên chuẩn từ game cho Advance, Refine & kỹ năng Magic 7★, Evolve và Second Origin.',
    calcTabEvolve: 'Evolve',
    calcTabAdvance: 'Advance',
    calcTabRefine: 'Refine',
    calcTabOrigin: 'Second Origin',
    calcTotalLabel: 'Tổng cộng',
    calcRefineStonesCol: 'Refining Stone',
    calcMagicUnlockLabel: 'Mở khóa Magic 7★',
    calcMagicOrderNote: 'Thứ tự mở khóa trong game: Magic 5 → 4 → 3 → 2 → 1. Chỉ hiệu ứng Magic mở sau cùng có hiệu lực.',
    calcEquip7Title: 'Chỉ Số & Kỹ Năng Magic Của Trang Bị 7★ (Mở Sau Khi Tinh Luyện +9)',
    calcFodderGoldNote: 'Cộng thêm Gold nâng phôi R3/R4/R5',
    calcEvolveCrystalCol: 'Evolution Crystal',
    calcEvolveCopiesCol: 'Thẻ trùng',
    calcEvolveServerNote: '',
    calcLevelCol: 'Cấp',
    calcBonusCol: 'Chỉ số',
    calcFrom: 'Từ',
    calcTo: 'Đến',
    calcStar: 'Số sao',
    calcBreakthrough: 'Bậc',
    calcTotalGold: 'Gold',
    calcTotalSteps: 'Tổng số bước',
    calcLvCap: 'Giới hạn cấp',
    calcGrowth: 'Hệ số tăng trưởng',
    calcStarCopies: 'Thẻ nguyên liệu lên sao',
    calcStepCol: 'Bước nâng',
    calcGoldCol: 'Gold',
    calcNoteCol: 'Hiệu quả',
    calcAdvanceNote: 'Lưu ý lên sao: Khi tiến hóa sang sao mới, bậc Tiến Cấp (Advance) sẽ giảm một nửa (làm tròn xuống).',
    calcHeroStarTier: 'Hạng Sao Tướng',
    calcMaxRank: 'Tiến cấp tối đa',
    calcRawFodder: 'Tổng thẻ phôi cùng sao',
    calcDirectMaterials: 'Phôi trực tiếp cần dùng',
    calcDirectNone: 'Chỉ tốn Gold (không cần phôi)',
    calcMaterialCol: 'Phôi yêu cầu',
    calcRawCardsCol: 'Số thẻ gốc',
    calcHeroLevelMode: 'Cấp Tướng',
    calcEquipLevelMode: 'Cấp Trang Bị',
    calcExpCurve: 'Nhóm EXP Tướng',
    calcEquipType: 'Loại Trang Bị',
    calcEquipWeapon: 'Vũ khí',
    calcEquipArmor: 'Áo giáp',
    calcEquipAccessory: 'Phụ kiện',
    calcTotalExp: 'Tổng EXP cần',
    calcLevelsGained: 'Số cấp tăng',
    calcCombineGold: 'Gold ghép',
    calcDecomposeStones: 'Refining Stone phân giải',
    calcGuildMode: 'Guild Skills',
    calcMagicMode: 'Magic Talents',
    calcContribution: 'Guild Contribution',
    calcGuildFund: 'Guild Fund',
    calcMagicStones: 'Magic Stone',
    calcReqPlayerLv: 'YC Cấp Nhân Vật',
    calcStatBonus: 'Tổng Chỉ Số Cộng Thêm',
    calcTalent: 'Thiên Phú',
    calcGuildSkill: 'Kỹ Năng Hội',
    calcPresets: 'Mốc nhanh',
    calcBreakdown: 'Chi tiết từng bước',
    calcCardsUnit: 'thẻ',
    heroesTitle: 'Thông Tin Tướng Chi Tiết',
    heroesSubtitle: 'Tra cứu đầy đủ chỉ số, tăng trưởng, kỹ năng, nội tại Thức Tỉnh (Awake) và Kích Duyên (Fate) của toàn bộ tướng trong game.',
    heroesSectionTab: 'Danh Sách Tướng',
    heroesUnit: 'tướng',
    heroesSearchPlaceholder: 'Tìm tên tướng, kỹ năng, nội tại Awake, kích duyên hoặc ID...',
    heroesEmptyTitle: 'Không tìm thấy tướng phù hợp',
    heroesEmptyDesc: 'Hãy thử bỏ bộ lọc sao/hệ tướng hoặc tìm bằng từ khóa khác.',
    heroCareerAll: 'Tất cả hệ',
    heroCareerAttack: 'Attack',
    heroCareerMagic: 'Magic',
    heroCareerDefense: 'Defense',
    heroCareerPower: 'Power',
    heroCareerOther: 'Khác',
    heroSortHp: 'HP (Cao → Thấp)',
    heroSortAtk: 'ATK (Cao → Thấp)',
    heroSortDef: 'DEF (Cao → Thấp)',
    heroSortMp: 'Magic (Cao → Thấp)',
    heroAwakenShort: 'Awake',
    heroFateShort: 'Duyên',
    heroFormsLabel: 'Bậc sao',
    heroEvolveLabel: 'Evolve',
    heroDetailHint: 'Chỉ số, kỹ năng, Awake & Kích duyên',
    heroCopyInfo: 'Sao chép',
    heroSecStats: 'Chỉ Số Cơ Bản & Tăng Trưởng',
    heroSecSkills: 'Kỹ Năng (Skills)',
    heroSecAwaken: 'Thức Tỉnh / Nội Tại Awake',
    heroSecFate: 'Kích Duyên (Fate Bonds)',
    heroSkillUltimate: 'Ultimate',
    heroSkillTalent: 'Talent',
    heroSkillNormal: 'Đánh thường',
    heroSkillChance: 'Tỉ lệ',
    heroNoAwaken: 'Tướng này không có kỹ năng Thức Tỉnh (Awake).',
    heroNoFate: 'Tướng này không có kích duyên.',
    heroAwakenTypeAura: 'Hào quang đội',
    heroAwakenTypeTrigger: 'Hiệu ứng chiến đấu',
    heroAwakenTypePassive: 'Nội tại chỉ số',
    heroFateEquipTag: 'Trang bị',
    heroFateHeroTag: 'Tướng',
    heroFateEquipPrefix: 'Trang bị',
    heroFateDeployPrefix: 'Cùng ra trận',
    heroSkillTypeHeal: 'Hồi máu',
    heroSkillTypeBuff: 'Buff',
    heroSkillTypeControl: 'Khống chế',
    heroScaleMagic: 'Magic',
    heroScaleAtk: 'ATK',
    heroScope1: '1 mục tiêu',
    heroScope2: '1 mục tiêu ngẫu nhiên',
    heroScope3: 'Ngẫu nhiên hàng trước',
    heroScope4: 'Ngẫu nhiên hàng sau',
    heroScope5: 'Ít máu nhất',
    heroScope6: '2 mục tiêu ngẫu nhiên',
    heroScope7: '3 mục tiêu ngẫu nhiên',
    heroScope7Ally: '3 đồng đội',
    heroScope8: 'Hàng sau',
    heroScope9: 'Hàng trước',
    heroScope9Ally: 'Đồng đội hàng trước',
    heroScope10: 'Hàng dọc',
    heroScope11: '2 mục tiêu ít máu nhất',
    heroScope12: 'Toàn bộ mục tiêu',
    heroScope12Ally: 'Toàn bộ đồng đội',
    heroScope12Enemy: 'Toàn bộ địch',
    heroScope13: 'Toàn bộ mục tiêu nam',
    heroScope14: 'Toàn bộ mục tiêu nữ',
    heroScope15: 'Bản thân',
    heroScope16: 'Đồng đội cùng hàng dọc',
    heroScope17: 'Đồng đội',
    heroScope18: 'Ưu tiên hàng sau',
    skinsTitle: 'Kho Ảnh Tham Khảo Mod Skin',
    skinsSubtitle: 'Tổng hợp bộ skin mod chọn lọc của Du0ngVanBa0 cùng kho ảnh tướng phong cách khác. Bấm tải ngay ảnh PNG sắc nét để dùng trực tiếp trên Asset Studio.',
    skinsSectionTab: 'Thư Viện Ảnh Tham Khảo',
    skinsUnit: 'ảnh',
    skinsColCustom: 'Du0ngVanBa0 Mod',
    skinsColAlternate: 'Kho Tham Khảo',
    skinsBadgeCustom: 'MOD',
    skinsBadgeAlternate: 'ALT',
    skinsSearchPlaceholder: 'Tìm tên tướng hoặc tên file (VD: Natsu, Erza, nazi6)...',
    skinsEmptyTitle: 'Không tìm thấy ảnh phù hợp',
    skinsEmptyDesc: 'Hãy thử đổi bộ sưu tập hoặc tìm bằng tên tướng khác.',
    skinsPreviewBtn: 'Xem ảnh',
    skinsDownloadBig: 'Tải Ảnh Toàn Thân (.png)',
    skinsDownloadFace: 'Tải Avatar (.png)',
    skinsDownloaded: 'Đã tải xuống!',
    skinsFullBodyLabel: 'Toàn Thân (Full Body)',
    skinsAvatarLabel: 'Avatar Đội Hình',
    skinsGuideTitle: 'Cách dùng ảnh này để mod skin',
    skinsGuideDesc: 'Bấm tải file PNG phía trên, mở MagicOnline Asset Studio trên máy tính, chọn tướng cần thay ở tab Tài Nguyên, kéo thả ảnh PNG vừa tải vào khung chỉnh sửa → Lưu → Xuất APK.',
    skinsStudioBannerTitle: 'Muốn áp dụng ngay các ảnh skin này vào game?',
    skinsStudioBannerDesc: 'Tải ảnh PNG từ kho bên dưới và dùng cùng MagicOnline Asset Studio (PC) — xem trước thẻ tướng 1:1, cắt ảnh trực tiếp và xuất APK 1 bấm.',
    skinsOpenStudioCta: 'Mod Game (PC)',
    skinsOpenApkCta: 'Mod Game (APK)',
    skinsSortNewest: 'Mới → Cũ',
    skinsSortNameDesc: 'Tên (Z → A)',
    notifTitle: 'Thông báo',
    notifUnread: 'Chưa đọc',
    notifRead: 'Đã đọc',
    notifMarkAllRead: 'Đọc tất cả',
    notifMarkRead: 'Đánh dấu đã đọc',
    notifMarkUnread: 'Đánh dấu chưa đọc',
    notifEmpty: 'Chưa có thông báo nào.',
  },
};
