import type { Locale } from '../types/drops';

export interface TranslationDict {
  brandTitle: string;
  brandSubtitle: string;
  pageTitle: string;
  pageSubtitle: string;
  navHome: string;
  navDropDb: string;
  navFragments: string;
  navHeroes: string;
  navEquipment: string;
  navProps: string;
  navStudio: string;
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
}

export const TRANSLATIONS: Record<Locale, TranslationDict> = {
  en: {
    brandTitle: 'MagicDB',
    brandSubtitle: 'MagicOnline Drop Database',
    pageTitle: 'Stage Drop Lookup',
    pageSubtitle: 'Search every hero fragment, hero card, equipment, and material across Normal, Hard/Elite, and Nightmare (SSS).',
    navHome: 'Drop Overview',
    navDropDb: 'Stage Drop Lookup',
    navFragments: 'Hero Fragments',
    navHeroes: 'Hero Cards',
    navEquipment: 'Equipment',
    navProps: 'Props & Materials',
    navStudio: 'Asset Studio (PC)',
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
  },
  vi: {
    brandTitle: 'MagicDB',
    brandSubtitle: 'Tra Cứu Rớt Ải MagicOnline',
    pageTitle: 'Tra Cứu Rớt Ải',
    pageSubtitle: 'Tra cứu toàn bộ mảnh tướng, tướng nguyên con, trang bị và nguyên liệu trên tất cả ải Normal, Hard/Elite và Ác Mộng (SSS).',
    navHome: 'Tổng Quan',
    navDropDb: 'Tra Cứu Rớt Ải',
    navFragments: 'Mảnh Tướng',
    navHeroes: 'Tướng Nguyên Con',
    navEquipment: 'Trang Bị',
    navProps: 'Đạo Cụ & Nguyên Liệu',
    navStudio: 'Asset Studio (PC)',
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
    goldTag: 'VÀNG',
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
    drawerGold: 'Vàng',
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
  },
};
