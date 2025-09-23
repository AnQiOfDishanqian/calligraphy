/*
 * config.ts
 *
 * Created on Sep 23, 2025 14:32:14
 * Copyright (c) 2025 AnQi of Dishanqian
 *
 * <en_us>Purpose: Provide configuration-related enumeration, type, default value, report type, date type options, edit area type drop-down list options, related events, etc., to handle synchronization problems between editing area and configuration area, report generation and update mechanisms</en_us>
 * <zh_cn>用途：提供配置相关枚举、type、默认值、报表类型、日期类型选项、编辑区类型下拉列表选项、相关事件等，以松散结构处理编辑区与配置区的同步问题、报表生成与更新机制</zh_cn>
 * <zh_tw>用途：提供配置相關枚舉、type、默認值、報表類型、日期類型選項、編輯區類型下拉列表選項、相關事件等，以鬆散結構處理編輯區與配置區的同步問題、報表生成與更新機制</zh_tw>
 */

import { getDateValue } from './dateHelper';

/** @type {{ id: string; isShow: boolean; text: string }} <en_us>Type: Page Title</en_us><zh_cn>类型：页面标题</zh_cn><zh_tw>類型：頁面標題</zh_tw>
 * @export
 */
export type PageSubject = { id: string; isShow: boolean; text: string };
/** @type {{ id: string; isShow: boolean }} <en_us>Type: Page Name</en_us><zh_cn>类型：页面姓名</zh_cn><zh_tw>類型：頁面姓名</zh_tw>
 * @export
 */
export type PageName = { id: string; isShow: boolean };
/** @type {{ id: string; isShow: boolean }} <en_us>Type: Page seat number</en_us><zh_cn>类型：页面座号</zh_cn><zh_tw>類型：頁面座號</zh_tw>
 * @export
 */
export type PageSeatNumber = { id: string; isShow: boolean };
// text: string;
/** @type {{ id: string; isShow: boolean; date: string; kind: string }} <en_us>Type: Page date</en_us><zh_cn>类型：页面日期</zh_cn><zh_tw>類型：頁面日期</zh_tw>
 * @export
 */
export type PageDate = { id: string; isShow: boolean; date: string; kind: string };
/** @type {{ id: string; row: number; col: number; image: string }} <en_us>Type: Page grid</en_us><zh_cn>类型：页面格子</zh_cn><zh_tw>類型：頁面格子</zh_tw>
 * @export
 */
export type PageCell = { id: string; row: number; col: number; image: string };

/** @type {PageSubject & PageName & PageSeatNumber & PageDate} <en_us>Composite types of page title, page name, page seat number, page date</en_us><zh_cn>页面标题、页面姓名、页面座号、页面日期几种类型的复合类型</zh_cn><zh_tw>頁面標題、頁面姓名、頁面座號、頁面日期幾種類型的複合類型</zh_tw>
 * @export
 */
export type PageAny = PageSubject & PageName & PageSeatNumber & PageDate; //  & PageCell;

/** @type {{ [id: string]: PageAny }} <en_us>Map: Configure normal properties, keys are strings, and values are objects</en_us><zh_cn>映射：配置普通属性，键为字符串，值为对象</zh_cn><zh_tw>映射：配置普通屬性，鍵為字符串，值為對象</zh_tw>
 * @export
 */
export type IdToDataMap = { [id: string]: PageAny };
/** @type {{ [id: string]: any }} <en_us>Map: Configure the top-level attribute, the key is a string, and the value is any type</en_us><zh_cn>映射：配置顶层属性，键为字符串，值为任意类型</zh_cn><zh_tw>映射：配置頂層屬性，鍵為字符串，值為任意類型</zh_tw>
 * @export
 */
export type IdToValueMap = { [id: string]: any };

/**
 * @export
 * @enum {number} <en_us>Date Type</en_us><zh_cn>日期类型</zh_cn><zh_tw>日期類型</zh_tw>
 */
export enum DateKind {
  /** <en_us>The year, month and day are specified, and there is no need to fill in it</en_us><zh_cn>年月日都指定，不需要手填</zh_cn><zh_tw>年月日都指定，不需要手填</zh_tw> */
  YearMonthDay = 'year_month_day',
  /** <en_us>Only specify the year, no month or day is specified, print underline and fill in</en_us><zh_cn>仅指定年份，月日都不指定，打印下划线手填</zh_cn><zh_tw>僅指定年份，月日都不指定，打印下劃線手填</zh_tw> */
  Year = 'year',
  /** <en_us>Do not specify the year, month and day, print all underlines and fill in</en_us><zh_cn>年月日都不指定，全部打印下划线手填</zh_cn><zh_tw>年月日都不指定，全部打印下劃線手填</zh_tw> */
  Empty = '',
}

/** @type {string} <en_us>Date Selection Control Default Value</en_us><zh_cn>日期选择控件默认值</zh_cn><zh_tw>日期選擇控件默認值</zh_tw>*/
const defaultDateValue = getDateValue(new Date());

/**
 * @export
 * @class Default <en_us>Default value</en_us><zh_cn>默认值</zh_cn><zh_tw>默認值</zh_tw>
 */
export class Default {
  // config area
  /**
   * @static <en_us>Whether the left page (if there is no left or right page, it is the whole page) displays the theme default value</en_us><zh_cn>左页（如果不分左右页，则为整页的）是否显示主题默认值</zh_cn><zh_tw>左頁（如果不分左右頁，則為整頁的）是否顯示主題默認值</zh_tw>
   * @memberof Default
   */
  static readonly LeftPageSubjectIsShow = true;
  /**
   * @static <en_us>Left page (if there is no left or right page, it is the whole page) theme text default value</en_us><zh_cn>左页（如果不分左右页，则为整页的）主题文本默认值</zh_cn><zh_tw>左頁（如果不分左右頁，則為整頁的）主題文本默認值</zh_tw>
   * @memberof Default
   */
  static readonly LeftPageSubject = '课堂练习';
  /**
   * @static <en_us>Whether the left page (if there is no left or right page, it is the whole page) will display the name default value</en_us><zh_cn>左页（如果不分左右页，则为整页的）是否显示姓名默认值</zh_cn><zh_tw>左頁（如果不分左右頁，則為整頁的）是否顯示姓名默認值</zh_tw>
   * @memberof Default
   */
  static readonly LeftPageNameIsShow = true;
  /**
   * @static <en_us>Whether the left page (if there is no left or right page, it is the whole page) will display the default value of the seat number</en_us><zh_cn>左页（如果不分左右页，则为整页的）是否显示座号默认值</zh_cn><zh_tw>左頁（如果不分左右頁，則為整頁的）是否顯示座號默認值</zh_tw>
   * @memberof Default
   */
  static readonly LeftPageSeatNumberIsShow = true;
  /**
   * @static <en_us>Whether the left page (if there is no left or right page, it is the whole page) displays the date default value</en_us><zh_cn>左页（如果不分左右页，则为整页的）是否显示日期默认值</zh_cn><zh_tw>左頁（如果不分左右頁，則為整頁的）是否顯示日期默認值</zh_tw>
   * @memberof Default
   */
  static readonly LeftPageDateIsShow = true;
  /**
   * @static <en_us>Left page (if there is no left or right page, it is the whole page) Default date type</en_us><zh_cn>左页（如果不分左右页，则为整页的）默认日期类型</zh_cn><zh_tw>左頁（如果不分左右頁，則為整頁的）默認日期類型</zh_tw>
   * @memberof Default
   */
  static readonly LeftPageDateKind = DateKind.YearMonthDay;
  /**
   * @static <en_us>The left page (if there is no left or right page, it is the whole page) default date</en_us><zh_cn>左页（如果不分左右页，则为整页的）默认日期</zh_cn><zh_tw>左頁（如果不分左右頁，則為整頁的）默認日期</zh_tw>
   * @memberof Default
   */
  static readonly LeftPageDate = defaultDateValue;

  /**
   * @static <en_us>Whether the theme default value is displayed on the right page</en_us><zh_cn>右页是否显示主题默认值</zh_cn><zh_tw>右頁是否顯示主題默認值</zh_tw>
   * @memberof Default
   */
  static readonly RightPageSubjectIsShow = true;
  /**
   * @static <en_us>Default value of the theme text on the right page</en_us><zh_cn>右页主题文本默认值</zh_cn><zh_tw>右頁主題文本默認值</zh_tw>
   * @memberof Default
   */
  static readonly RightPageSubject = '课堂练习';
  /**
   * @static <en_us>Whether the name default value is displayed on the right page</en_us><zh_cn>右页是否显示姓名默认值</zh_cn><zh_tw>右頁是否顯示姓名默認值</zh_tw>
   * @memberof Default
   */
  static readonly RightPageNameIsShow = true;
  /**
   * @static <en_us>Whether the right page displays the default seat number value</en_us><zh_cn>右页是否显示座号默认值</zh_cn><zh_tw>右頁是否顯示座號默認值</zh_tw>
   * @memberof Default
   */
  static readonly RightPageSeatNumberIsShow = true;
  /**
   * @static <en_us>Whether the right page displays the date default value</en_us><zh_cn>右页是否显示日期默认值</zh_cn><zh_tw>右頁是否顯示日期默認值</zh_tw>
   * @memberof Default
   */
  static readonly RightPageDateIsShow = true;
  /**
   * @static <en_us>Default date type on the right page</en_us><zh_cn>右页默认日期类型</zh_cn><zh_tw>右頁默認日期類型</zh_tw>
   * @memberof Default
   */
  static readonly RightPageDateKind = DateKind.YearMonthDay;
  /**
   * @static <en_us>Default date on the right page</en_us><zh_cn>右页默认日期</zh_cn><zh_tw>右頁默認日期</zh_tw>
   * @memberof Default
   */
  static readonly RightPageDate = defaultDateValue;

  /**
   * @static <en_us>The default font color of title, name, seat number, date</en_us><zh_cn>标题、姓名、座号、日期的字体默认颜色</zh_cn><zh_tw>標題、姓名、座號、日期的字體默認顏色</zh_tw>
   * @memberof Default
   */
  static readonly FontColor = '#00b050';
  /**
   * @static <en_us>Default color of Tianzi Grid Exterior Frame Line</en_us><zh_cn>田字格外框线默认颜色</zh_cn><zh_tw>田字格外框線默認顏色</zh_tw>
   * @memberof Default
   */
  static readonly OuterBorderColor = '#00b050';
  /**
   * @static <en_us>Default color of cross-line in the field grid</en_us><zh_cn>田字格内十字线默认颜色</zh_cn><zh_tw>田字格內十字線默認顏色</zh_tw>
   * @memberof Default
   */
  static readonly InnerBorderColor = '#70d39d';
  /**
   * @static <en_us>Default side length of the Tianzi grid</en_us><zh_cn>田字格默认边长</zh_cn><zh_tw>田字格默認邊長</zh_tw>
   * @memberof Default
   */
  static readonly SizeLength = '1.5cm';
  /**
   * @static <en_us>The default number of columns for the work (if it is divided into two pages, the number of columns on the left and right pages is the same, this is the number of columns on the left or right pages; if it is not divided into two pages, it is the number of columns on the whole page)</en_us><zh_cn>作品默认列数（如果分左右两页，则左右页列数相同，此为左页或右页的列数；如果不分左右页，则为整页列数）</zh_cn><zh_tw>作品默認列數（如果分左右兩頁，則左右頁列數相同，此為左頁或右頁的列數；如果不分左右頁，則為整頁列數）</zh_tw>
   * @memberof Default
   */
  static readonly ColCount = '7';
  /**
   * @static <en_us>Default number of lines for work</en_us><zh_cn>作品默认行数</zh_cn><zh_tw>作品默認行數</zh_tw>
   * @memberof Default
   */
  static readonly RowCount = '13';
  /**
   * @static <en_us>Default file name of the work paper background image</en_us><zh_cn>作品纸背景图默认文件名</zh_cn><zh_tw>作品紙背景圖默認文件名</zh_tw>
   * @memberof Default
   */
  static readonly ArtworkPaperImageFile = '';
  /**
   * @static <en_us>Default src value of work paper background image</en_us><zh_cn>作品纸背景图默认src值</zh_cn><zh_tw>作品紙背景圖默認src值</zh_tw>
   * @memberof Default
   */
  static readonly ArtworkPaperImage = '';
  /**
   * @static <en_us>Default color of the work paper frame line</en_us><zh_cn>作品纸框线默认颜色</zh_cn><zh_tw>作品紙框線默認顏色</zh_tw>
   * @memberof Default
   */
  static readonly ArtworkPaperBorderColor = '#00b050';
  /**
   * @static <en_us>Default width of the work paper frame line</en_us><zh_cn>作品纸框线默认宽度</zh_cn><zh_tw>作品紙框線默認寬度</zh_tw>
   * @memberof Default
   */
  static readonly ArtworkPaperBorderLineWidth = '0.2';

  // edit area
  /**
   * @static <en_us>Whether the check box default value is displayed in the editing area</en_us><zh_cn>编辑区是否显示复选框默认值</zh_cn><zh_tw>編輯區是否顯示複選框默認值</zh_tw>
   * @memberof Default
   */
  static readonly EditItemIsShow = true;
  /**
   * @static <en_us>Edit area input box default value</en_us><zh_cn>编辑区输入框默认值</zh_cn><zh_tw>編輯區輸入框默認值</zh_tw>
   * @memberof Default
   */
  static readonly EditItemText = '';
  /**
   * @static <en_us>Editor area date type default value</en_us><zh_cn>编辑区日期类型默认值</zh_cn><zh_tw>編輯區日期類型默認值</zh_tw>
   * @memberof Default
   */
  static readonly EditItemDateKind = DateKind.YearMonthDay;
  /**
   * @static <en_us>Editor area date selection control default value</en_us><zh_cn>编辑区日期选择控件默认值</zh_cn><zh_tw>編輯區日期選擇控件默認值</zh_tw>
   * @memberof Default
   */
  static readonly EditItemDate = defaultDateValue;
  /**
   * @static <en_us>Default value of grid line number in the edit area</en_us><zh_cn>编辑区格子行号默认值</zh_cn><zh_tw>編輯區格子行號默認值</zh_tw>
   * @memberof Default
   */
  static readonly EditItemRowIndex = '1';
  /**
   * @static <en_us>Edit area grid column number default value</en_us><zh_cn>编辑区格子列号默认值</zh_cn><zh_tw>編輯區格子列號默認值</zh_tw>
   * @memberof Default
   */
  static readonly EditItemColIndex = '1';

  /**
   * @static <en_us>Edit area img control default src value</en_us><zh_cn>编辑区img控件默认src值</zh_cn><zh_tw>編輯區img控件默認src值</zh_tw>
   * @memberof Default
   */
  static readonly EditItemImage = '';
}

/**
 * @export
 * @enum {number} <en_us>Enumeration: Work Type</en_us><zh_cn>枚举：作品类型</zh_cn><zh_tw>枚舉：作品類型</zh_tw>
 */
export enum ArtworkKind {
  /** <en_us>Unknown</en_us><zh_cn>未知</zh_cn><zh_tw>未知</zh_tw> */
  Unknown = 'unknown',

  /** <en_us>Horizontal A4, with titles on the left and right</en_us><zh_cn>横向A4，左右带标题</zh_cn><zh_tw>橫向A4，左右帶標題</zh_tw> */
  A4_landscape_04 = 'A4_landscape_04',
  /** <en_us>Horizontal A4, Work Paper</en_us><zh_cn>横向A4，作品纸</zh_cn><zh_tw>橫向A4，作品紙</zh_tw> */
  A4_landscape_01 = 'A4_landscape_01',
  /** <en_us>Horizontal A4, whole page exercise paper</en_us><zh_cn>横向A4，整页练习纸</zh_cn><zh_tw>橫向A4，整頁練習紙</zh_tw> */
  A4_landscape_02 = 'A4_landscape_02',
  /** <en_us>Horizontal A4, left and right 13×18</en_us><zh_cn>横向A4，左右13×18</zh_cn><zh_tw>橫向A4，左右13×18</zh_tw> */
  A4_landscape_03 = 'A4_landscape_03',

  /** <en_us>Longitary A4, Work Paper</en_us><zh_cn>纵向A4，作品纸</zh_cn><zh_tw>縱向A4，作品紙</zh_tw> */
  A4_portrait_01 = 'A4_portrait_01',
}

/** @type {Array<{value: ArtworkKind, label: string}>} <en_us>Array: Work Type drop-down list control options</en_us><zh_cn>数组：作品类型下拉列表控件选项</zh_cn><zh_tw>數組：作品類型下拉列表控件選項</zh_tw>
 * @export
 */
export const artworkKindOptions = [
  /** @type {{value: ArtworkKind, label: string}} <en_us>Horizontal A4, with titles on the left and right</en_us><zh_cn>横向A4，左右带标题</zh_cn><zh_tw>橫向A4，左右帶標題</zh_tw>*/
  { value: ArtworkKind.A4_landscape_04, label: '横向A4，左右带标题' }, // A4 landscape, divided into left and right pages
  /** @type {{value: ArtworkKind, label: string}} <en_us>Horizontal A4, Work Paper</en_us><zh_cn>横向A4，作品纸</zh_cn><zh_tw>橫向A4，作品紙</zh_tw>*/
  // { value: ArtworkKind.A4_landscape_01, label: '横向A4，作品纸' }, // A4 landscape, artwork paper
  /** @type {{value: ArtworkKind, label: string}} <en_us>Horizontal A4, whole page exercise paper</en_us><zh_cn>横向A4，整页练习纸</zh_cn><zh_tw>橫向A4，整頁練習紙</zh_tw>*/
  { value: ArtworkKind.A4_landscape_02, label: '横向A4，整页练习纸' }, // A4 landscape, full page exercise paper
  /** @type {{value: ArtworkKind, label: string}} <en_us>Horizontal A4, left and right 13×18</en_us><zh_cn>横向A4，左右13×18</zh_cn><zh_tw>橫向A4，左右13×18</zh_tw>*/
  { value: ArtworkKind.A4_landscape_03, label: '横向A4，左右13×18' }, // A4 landscape, divided into left and right pages without subject or name row

  /** @type {{value: ArtworkKind, label: string}} <en_us>Longitary A4, Work Paper</en_us><zh_cn>纵向A4，作品纸</zh_cn><zh_tw>縱向A4，作品紙</zh_tw>*/
  // { value: ArtworkKind.A4_portrait_01, label: '纵向A4，作品纸' }, // A4 portrait, artwork paper
];

/** @type {Array<{value: DateKind, label: string}>} <en_us>Array: Date type selection drop-down list control option</en_us><zh_cn>数组：日期类型选择下拉列表控件option选项</zh_cn><zh_tw>數組：日期類型選擇下拉列表控件option選項</zh_tw>*/
const dateKindOptions = [
  /** @type {{value: DateKind, label: string}} <en_us>The year, month and day are all specified, no underscore is used, and no manual date is required</en_us><zh_cn>年月日皆已指定，不使用下划线，不需要手填日期</zh_cn><zh_tw>年月日皆已指定，不使用下劃線，不需要手填日期</zh_tw>*/
  { value: DateKind.YearMonthDay, label: '2025年08月08日' },
  /** @type {{value: DateKind, label: string}} <en_us>The moon and the sun are empty (use underscore instead for filling in)</en_us><zh_cn>月日皆空（使用下划线代替以备填写）</zh_cn><zh_tw>月日皆空（使用下劃線代替以備填寫）</zh_tw>*/
  { value: DateKind.Year, label: '2025年____月____日' },
  /** @type {{value: DateKind, label: string}} <en_us>The year, month and day are empty (use underscore instead for filling in)</en_us><zh_cn>年月日皆空（使用下划线代替以备填写）</zh_cn><zh_tw>年月日皆空（使用下劃線代替以備填寫）</zh_tw>*/
  { value: DateKind.Empty, label: '______年____月____日' },
];
/** @type {string} <en_us>Date type selection drop-down list html</en_us><zh_cn>日期类型选择下拉列表html</zh_cn><zh_tw>日期類型選擇下拉列表html</zh_tw>
 * @export
 */
export const dateKindSelectElementHtml = '<option disabled>Please select the kind of date:</option>'.concat(
  dateKindOptions.map(({ value, label }: { value: string; label: string }) => `<option value='${value}'>${label}</option>`).join('')
);

/** @type {
 *   @type {ArtworkKind} <en_us>Project Type</en_us><zh_cn>作品类型</zh_cn><zh_tw>作品類型</zh_tw>
 *   artworkKind: ArtworkKind;
 *   @type {string} <en_us>Report file name. If this item is empty, the title is the file name. If it is not empty, this item will be preferred</en_us><zh_cn>报表文件名，如果此项为空则以title为文件名，若不为空则本项优先</zh_cn><zh_tw>報表文件名，如果此項為空則以title為文件名，若不為空則本項優先</zh_tw>
 *   filename: string;
 *
 *   @type {string} <en_us>Subpage title is also used for report names. When filename is not empty, report names shall be subject to filename</en_us><zh_cn>子页面标题，同时也用于报表名，当filename不为空时，报表名以filename为准</zh_cn><zh_tw>子頁面標題，同時也用於報表名，當filename不為空時，報表名以filename為準</zh_tw>
 *   title: string;
 *
 *   @type {string} <en_us>Subpage dynamic style sheet content</en_us><zh_cn>子页面动态样式表内容</zh_cn><zh_tw>子頁面動態樣式表內容</zh_tw>
 *   css: string;
 *   @type {string} <en_us>Subpage body entire html</en_us><zh_cn>子页面body整个html</zh_cn><zh_tw>子頁面body整個html</zh_tw>
 *   html: string;
 *
 *   @type {IdToDataMap} <en_us>Map: Configure the left and right page attributes to the object</en_us><zh_cn>映射：配置左右页属性到对象</zh_cn><zh_tw>映射：配置左右頁屬性到對象</zh_tw>
 *   idToDataMap: IdToDataMap;
 *   @type {IdToValueMap} <en_us>Mapping: Configure top-level attributes to values</en_us><zh_cn>映射：配置顶层属性到值</zh_cn><zh_tw>映射：配置頂層屬性到值</zh_tw>
 *   idToValueMap: IdToValueMap;
 *
 *   @type {string} <en_us>Edit area current edit item drop-down list html</en_us><zh_cn>编辑区当前编辑项下拉列表html</zh_cn><zh_tw>編輯區當前編輯項下拉列表html</zh_tw>
 *   editItemHtml: string;
 * } <en_us>Type:Configuration</en_us><zh_cn>类型：配置</zh_cn><zh_tw>類型：配置</zh_tw>
 * @export
 */
export type Config = {
  /** @type {ArtworkKind} <en_us>Project Type</en_us><zh_cn>作品类型</zh_cn><zh_tw>作品類型</zh_tw> */
  artworkKind: ArtworkKind;
  /** @type {string} <en_us>Report file name. If this item is empty, the title is the file name. If it is not empty, this item will be preferred</en_us><zh_cn>报表文件名，如果此项为空则以title为文件名，若不为空则本项优先</zh_cn><zh_tw>報表文件名，如果此項為空則以title為文件名，若不為空則本項優先</zh_tw> */
  filename: string;

  /** @type {string} <en_us>Subpage title is also used for report names. When filename is not empty, report names shall be subject to filename</en_us><zh_cn>子页面标题，同时也用于报表名，当filename不为空时，报表名以filename为准</zh_cn><zh_tw>子頁面標題，同時也用於報表名，當filename不為空時，報表名以filename為準</zh_tw> */
  title: string;

  /** @type {string} <en_us>Subpage dynamic style sheet content</en_us><zh_cn>子页面动态样式表内容</zh_cn><zh_tw>子頁面動態樣式表內容</zh_tw> */
  css: string;
  /** @type {string} <en_us>Subpage body entire html</en_us><zh_cn>子页面body整个html</zh_cn><zh_tw>子頁面body整個html</zh_tw> */
  html: string;

  /** @type {IdToDataMap} <en_us>Map: Configure the left and right page attributes to the object</en_us><zh_cn>映射：配置左右页属性到对象</zh_cn><zh_tw>映射：配置左右頁屬性到對象</zh_tw> */
  idToDataMap: IdToDataMap;
  /** @type {IdToValueMap} <en_us>Mapping: Configure top-level attributes to values</en_us><zh_cn>映射：配置顶层属性到值</zh_cn><zh_tw>映射：配置頂層屬性到值</zh_tw> */
  idToValueMap: IdToValueMap;

  /** @type {string} <en_us>Edit area current edit item drop-down list html</en_us><zh_cn>编辑区当前编辑项下拉列表html</zh_cn><zh_tw>編輯區當前編輯項下拉列表html</zh_tw> */
  editItemHtml: string;
};
/** @type {Config} <en_us>Empty configuration</en_us><zh_cn>空配置</zh_cn><zh_tw>空配置</zh_tw>
 * @export
 */
export const emptyConfig: Config = {
  artworkKind: ArtworkKind.Unknown,
  filename: '',

  title: '',
  css: '',
  html: '',

  idToDataMap: {},
  idToValueMap: {},

  editItemHtml: '',
};
/** @type {Config} <en_us>Configuration and its initial value (using the value of the empty configuration), using { ...emptyConfig } cannot achieve a deeper depth copy, use JSON.parse(JSON.stringify(emptyConfig))</en_us><zh_cn>配置及其初始值（使用空配置的值），使用{ ...emptyConfig }还不能达到更深层次的深度拷贝，改用JSON.parse(JSON.stringify(emptyConfig))</zh_cn><zh_tw>配置及其初始值（使用空配置的值），使用{ ...emptyConfig }還不能達到更深層次的深度拷貝，改用JSON.parse(JSON.stringify(emptyConfig))</zh_tw>
 * @export
 */
export const config: Config = JSON.parse(JSON.stringify(emptyConfig));
// export const config: Config = { ...emptyConfig };

/**
 * <en_us> Partial update of configuration data (direct lower-level attributes of config)</en_us>
 * <zh_cn>部分更新配置数据（config的直接下层属性）</zh_cn>
 * <zh_tw>部分更新配置數據（config的直接下層屬性）</zh_tw>
 *
 * @export
 * @param {object} partialData <en_us>Configure the direct lower-level properties of config</en_us><zh_cn>配置config的直接下层部分属性</zh_cn><zh_tw>配置config的直接下層部分屬性</zh_tw>
 */
export function updateConfigPartially(partialData: object) {
  // <en_us>Direct Object.assign() uses the direct lower-level attribute of config</en_us>
  // <zh_cn>直接Object.assign()使用替换config的直接下层属性</zh_cn>
  // <zh_tw>直接Object.assign()使用替換config的直接下層屬性</zh_tw>
  Object.assign(config, partialData);

  // <en_us>Do not directly involve idToValueMap, so id is an empty string</en_us>
  // <zh_cn>不直接涉及到idToValueMap，所以id为空字符串</zh_cn>
  // <zh_tw>不直接涉及到idToValueMap，所以id為空字符串</zh_tw>
  onConfigUpdatedFromConfigAreaEventArray.forEach((fn) => fn('', partialData));
}

/**
 * @export
 * @enum {number} <en_us>Enumeration: When updating part of the data configured with idToDataMap, update the source</en_us><zh_cn>枚举：更新配置idToDataMap的部分数据时，更新源头</zh_cn><zh_tw>枚舉：更新配置idToDataMap的部分數據時，更新源頭</zh_tw>
 */
export enum ConfigUpdateSource {
  ConfigArea = 'config-area',
  EditArea = 'edit-area',
}

/** @type {Array<(id: string, data: object) => void>} <en_us>Array: Update configuration idToDataMap event handler from configuration area</en_us><zh_cn>数组：从配置区更新配置idToDataMap事件处理程序</zh_cn><zh_tw>數組：從配置區更新配置idToDataMap事件處理程序</zh_tw>
 * @export
 */
export const onConfigUpdatedFromConfigAreaEventArray: Array<(id: string, data: object) => void> = [];
/** @type {Array<(id: string, data: object) => void>} <en_us>Array: Update configuration idToDataMap event handler from edit area</en_us><zh_cn>数组：从编辑区更新配置idToDataMap事件处理程序</zh_cn><zh_tw>數組：從編輯區更新配置idToDataMap事件處理程序</zh_tw>
 * @export
 */
export const onConfigUpdatedFromEditAreaEventArray: Array<(id: string, data: object) => void> = [];
/**
 * <en_us>Update the configuration idToDataMap object through id and part of the data object</en_us>
 * <zh_cn>通过id与部分数据对象，更新配置idToDataMap对象</zh_cn>
 * <zh_tw>通過id與部分數據對象，更新配置idToDataMap對象</zh_tw>
 *
 * @export
 * @param {string} id <en_us>Object id to update part of the data</en_us><zh_cn>要更新部分数据的对象id</zh_cn><zh_tw>要更新部分數據的對象id</zh_tw>
 * @param {object} partialData <en_us>Part of the updated data</en_us><zh_cn>所更新的部分数据</zh_cn><zh_tw>所更新的部分數據</zh_tw>
 * @param {ConfigUpdateSource} source <en_us>Source, editing area or configuration area</en_us><zh_cn>源头，编辑区或配置区</zh_cn><zh_tw>源頭，編輯區或配置區</zh_tw>
 */
export function updateConfigPartiallyById(id: string, partialData: object, source: ConfigUpdateSource): void {
  if (!(id in config.idToDataMap)) {
    return;
  }

  Object.assign(config.idToDataMap[id], partialData);

  switch (source) {
    case ConfigUpdateSource.ConfigArea:
      onConfigUpdatedFromConfigArea(id, partialData);
      break;
    case ConfigUpdateSource.EditArea:
      onConfigUpdatedFromEditArea(id, partialData);
      break;

    default:
      break;
  }
}
/**
 * <en_us>Trigger event: Update configuration idToDataMap from the configuration area (specify id and corresponding part of data)</en_us>
 * <zh_cn>触发事件：从配置区更新配置idToDataMap（指定id与对应部分数据）</zh_cn>
 * <zh_tw>觸發事件：從配置區更新配置idToDataMap（指定id與對應部分數據）</zh_tw>
 *
 *
 * @param {string} id <en_us>Updated object id</en_us><zh_cn>所更新的对象id</zh_cn><zh_tw>所更新的對象id</zh_tw>
 * @param {object} partialData <en_us>Some data objects</en_us><zh_cn>部分数据对象</zh_cn><zh_tw>部分數據對象</zh_tw>
 */
function onConfigUpdatedFromConfigArea(id: string, partialData: object) {
  onConfigUpdatedFromConfigAreaEventArray.forEach((fn) => fn(id, partialData));
}
/**
 * <en_us>Trigger event: Update configuration idToDataMap from the edit area (specify id and corresponding part of data)</en_us>
 * <zh_cn>触发事件：从编辑区更新配置idToDataMap（指定id与对应部分数据）</zh_cn>
 * <zh_tw>觸發事件：從編輯區更新配置idToDataMap（指定id與對應部分數據）</zh_tw>
 *
 *
 * @param {string} id <en_us>Updated object id</en_us><zh_cn>所更新的对象id</zh_cn><zh_tw>所更新的對象id</zh_tw>
 * @param {object} partialData <en_us>Some data objects</en_us><zh_cn>部分数据对象</zh_cn><zh_tw>部分數據對象</zh_tw>
 */
function onConfigUpdatedFromEditArea(id: string, partialData: object) {
  onConfigUpdatedFromEditAreaEventArray.forEach((fn) => fn(id, partialData));
}

/** @type {Array<() => void>} <en_us>Array: Configure the top-level attribute idToValueMap and other update event handlers</en_us><zh_cn>数组：配置顶层属性idToValueMap等更新事件处理程序</zh_cn><zh_tw>數組：配置頂層屬性idToValueMap等更新事件處理程序</zh_tw>
 * @export
 */
export const onTopConfigUpdatedEventArray: Array<() => void> = [];
/**
 * <en_us>Partially update idToValueMap and configure top-level properties</en_us>
 * <zh_cn>部分更新idToValueMap，配置顶层属性</zh_cn>
 * <zh_tw>部分更新idToValueMap，配置頂層屬性</zh_tw>
 *
 *
 * @export
 * @param {string} id <en_us>Configure the top-level attribute idToValueMap name</en_us><zh_cn>配置顶层属性idToValueMap名</zh_cn><zh_tw>配置頂層屬性idToValueMap名</zh_tw>
 * @param {any} value <en_us>Configure the top-level property idToValueMap value</en_us><zh_cn>配置顶层属性idToValueMap值</zh_cn><zh_tw>配置頂層屬性idToValueMap值</zh_tw>
 */
export function updateTopConfigPartially(id: string, value: any): void {
  if (!(id in config.idToValueMap)) {
    return;
  }

  // <en_us>This cannot use Object.assign because these values of idToValueMap are not objects</en_us>
  // <zh_cn>这个不能使用Object.assign，因为idToValueMap的这些值不是对象</zh_cn>
  // <zh_tw>這個不能使用Object.assign，因為idToValueMap的這些值不是對象</zh_tw>
  config.idToValueMap[id] = value;
  onTopConfigUpdated();
}
/**
 * <en_us>Trigger event: Configure top-level attribute update</en_us>
 * <zh_cn>触发事件：配置顶层属性更新</zh_cn>
 * <zh_tw>觸發事件：配置頂層屬性更新</zh_tw>
 *
 * @export
 */
export function onTopConfigUpdated() {
  onTopConfigUpdatedEventArray.forEach((fn) => fn());
}

/** @type {Array<() => void>} <en_us>Array: Page grid update event handler</en_us><zh_cn>数组：页面格子更新事件处理程序</zh_cn><zh_tw>數組：頁面格子更新事件處理程序</zh_tw>
 * @export
 */
export const onPageCellsUpdatedEventArray: Array<() => void> = [];
/**
 * <en_us>Trigger event: Page grid update</en_us>
 * <zh_cn>触发事件：页面格子更新</zh_cn>
 * <zh_tw>觸發事件：頁面格子更新</zh_tw>
 *
 * @export
 */
export function onPageCellsUpdated() {
  onPageCellsUpdatedEventArray.forEach((fn) => fn());
}

/**
 * @export
 * @enum {number} <en_us>Enumeration: Provides a list of values for the current edit item drop-down list in the edit area</en_us><zh_cn>枚举：提供编辑区当前编辑项下拉列表的值清单</zh_cn><zh_tw>枚舉：提供編輯區當前編輯項下拉列表的值清單</zh_tw>
 */
export enum EditItemValues {
  /**
   * <en_us>Left page title</en_us>
   * <zh_cn>左侧页面标题</zh_cn>
   * <zh_tw>左側頁面標題</zh_tw>
   *
   */
  LeftPageSubject = 'left-page-subject',
  /**
   * <en_us>Left page name</en_us>
   * <zh_cn>左侧页面姓名</zh_cn>
   * <zh_tw>左側頁面姓名</zh_tw>
   *
   */
  LeftPageName = 'left-page-name',
  /**
   * <en_us>Left page seat</en_us>
   * <zh_cn>左侧页面座位</zh_cn>
   * <zh_tw>左側頁面座位</zh_tw>
   *
   */
  LeftPageSeatNumber = 'left-page-seat-number',
  /**
   * <en_us>Left page date</en_us>
   * <zh_cn>左侧页面日期</zh_cn>
   * <zh_tw>左側頁面日期</zh_tw>
   *
   */
  LeftPageDate = 'left-page-date',
  /**
   * <en_us>Left page grid</en_us>
   * <zh_cn>左侧页面格子</zh_cn>
   * <zh_tw>左側頁面格子</zh_tw>
   *
   */
  LeftPageCell = 'left-page-cell',

  /**
   * <en_us>The title of the page on the right</en_us>
   * <zh_cn>右侧页面标题</zh_cn>
   * <zh_tw>右側頁面標題</zh_tw>
   *
   */
  RightPageSubject = 'right-page-subject',
  /**
   * <en_us>The name of the page on the right</en_us>
   * <zh_cn>右侧页面姓名</zh_cn>
   * <zh_tw>右側頁面姓名</zh_tw>
   *
   */
  RightPageName = 'right-page-name',
  /**
   * <en_us>Right page seat</en_us>
   * <zh_cn>右侧页面座位</zh_cn>
   * <zh_tw>右側頁面座位</zh_tw>
   *
   */
  RightPageSeatNumber = 'right-page-seat-number',
  /**
   * <en_us>Right page date</en_us>
   * <zh_cn>右侧页面日期</zh_cn>
   * <zh_tw>右側頁面日期</zh_tw>
   *
   */
  RightPageDate = 'right-page-date',
  /**
   * <en_us>Right page grid</en_us>
   * <zh_cn>右侧页面格子</zh_cn>
   * <zh_tw>右側頁面格子</zh_tw>
   *
   */
  RightPageCell = 'right-page-cell',
}

/** @type {string} <en_us>Edit area currently editing item drop-down list html first item (not optional, used to give corresponding prompts)</en_us><zh_cn>编辑区当前编辑项下拉列表html第一项（不可选，用于给予相应提示）</zh_cn><zh_tw>編輯區當前編輯項下拉列表html第一項（不可選，用於給予相應提示）</zh_tw>*/
const editItemDisabledOptionHtml = '<option disabled>Please select the item for editing:</option>';

/** @type {{ [artworkKind: string]: string }} <en_us>Mapping: Work type to the corresponding edit area. The current edit item drop-down list html</en_us><zh_cn>映射：作品类型到相应的编辑区当前编辑项下拉列表html</zh_cn><zh_tw>映射：作品類型到相應的編輯區當前編輯項下拉列表html</zh_tw>
 * @exports
 */
export const editItemHtmlMap = {
  /** @type {string} <en_us> "Horizontal A4, Work Paper" (some functions have not been determined yet, so it has not been completed, and this category cannot be selected) The corresponding editing area of the current editing item drop-down list html</en_us><zh_cn>“横向A4，作品纸”（部分功能还没确定，所以实际并未完成，也无法选择本类）对应的编辑区当前编辑项下拉列表html</zh_cn><zh_tw>“橫向A4，作品紙”（部分功能還沒確定，所以實際並未完成，也無法選擇本類）對應的編輯區當前編輯項下拉列表html</zh_tw>*/
  A4_landscape_01: editItemDisabledOptionHtml.concat(
    [{ value: EditItemValues.LeftPageCell, label: '格子' }].map(({ value, label }: { value: string; label: string }) => `<option value='${value}'>${label}</option>`).join()
  ),

  /** @type {string} <en_us>The current edit item drop-down list of the edit area corresponding to "Horizontal A4, Whole-page Practice Paper" html</en_us><zh_cn>“横向A4，整页练习纸”对应的编辑区当前编辑项下拉列表html</zh_cn><zh_tw>“橫向A4，整頁練習紙”對應的編輯區當前編輯項下拉列表html</zh_tw>*/
  A4_landscape_02: editItemDisabledOptionHtml.concat(
    [{ value: EditItemValues.LeftPageCell, label: '格子' }].map(({ value, label }: { value: string; label: string }) => `<option value='${value}'>${label}</option>`).join()
  ),

  /** @type {string} <en_us> "Horizontal A4, left and right 13×18" corresponding to the current editing item drop-down list html</en_us><zh_cn>“横向A4，左右13×18”对应的编辑区当前编辑项下拉列表html</zh_cn><zh_tw>“橫向A4，左右13×18”對應的編輯區當前編輯項下拉列表html</zh_tw>*/
  A4_landscape_03: editItemDisabledOptionHtml.concat(
    [
      { value: EditItemValues.LeftPageCell, label: '左页格子' },

      { value: EditItemValues.RightPageCell, label: '右页格子' },
    ]
      .map(({ value, label }: { value: string; label: string }) => `<option value='${value}'>${label}</option>`)
      .join()
  ),

  /** @type {string} <en_us> "Horizontal A4, left and right with title" corresponding to the edit area of the current edit item drop-down list html</en_us><zh_cn>“横向A4，左右带标题”对应的编辑区当前编辑项下拉列表html</zh_cn><zh_tw>“橫向A4，左右帶標題”對應的編輯區當前編輯項下拉列表html</zh_tw>*/
  A4_landscape_04: editItemDisabledOptionHtml.concat(
    [
      { value: EditItemValues.LeftPageSubject, label: '左页标题' },
      { value: EditItemValues.LeftPageName, label: '左页姓名' },
      { value: EditItemValues.LeftPageSeatNumber, label: '左页座位' },
      { value: EditItemValues.LeftPageDate, label: '左页日期' },
      { value: EditItemValues.LeftPageCell, label: '左页格子' },
      { value: EditItemValues.RightPageSubject, label: '右页标题' },
      { value: EditItemValues.RightPageName, label: '右页姓名' },
      { value: EditItemValues.RightPageSeatNumber, label: '右页座位' },
      { value: EditItemValues.RightPageDate, label: '右页日期' },
      { value: EditItemValues.RightPageCell, label: '右页格子' },
    ]
      .map(({ value, label }: { value: string; label: string }) => `<option value='${value}'>${label}</option>`)
      .join()
  ),

  /** @type {string} <en_us> "Longitudinal A4, Work Paper" (some functions have not been determined yet, so it has not been completed in fact, and this category cannot be selected) The corresponding editing area of the current editing item drop-down list html</en_us><zh_cn>“纵向A4，作品纸”（部分功能还没确定，所以实际并未完成，也无法选择本类）对应的编辑区当前编辑项下拉列表html</zh_cn><zh_tw>“縱向A4，作品紙”（部分功能還沒確定，所以實際並未完成，也無法選擇本類）對應的編輯區當前編輯項下拉列表html</zh_tw>*/
  A4_portrait_01: editItemDisabledOptionHtml.concat(
    [{ value: EditItemValues.LeftPageCell, label: '格子' }].map(({ value, label }: { value: string; label: string }) => `<option value='${value}'>${label}</option>`).join()
  ),
} as { [artworkKind: string]: string };
