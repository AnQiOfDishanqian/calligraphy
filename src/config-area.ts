/*
 * config-area.ts
 *
 * Created on Sep 23, 2025 14:27:56
 * Copyright (c) 2025 AnQi of Dishanqian
 *
 * <en_us>Purpose: Configuration area</en_us>
 * <zh_cn>用途：配置区</zh_cn>
 * <zh_tw>用途：配置區</zh_tw>
 */

import { getNowFilenamePostfix } from './dateHelper';
import { DPIHelper } from './DPIHelper';
import { bindUploadImageElement } from './imageHelper';
import { OuterPageCommand } from './messageBridge';
import { interactionWindow, messageBridge } from './calligraphyOuterMessage';
import {
  ArtworkKind,
  artworkKindOptions,
  config,
  ConfigUpdateSource,
  DateKind,
  dateKindSelectElementHtml,
  Default,
  onConfigUpdatedFromConfigAreaEventArray,
  onConfigUpdatedFromEditAreaEventArray,
  onTopConfigUpdated,
  onTopConfigUpdatedEventArray,
  updateConfigPartially,
  updateConfigPartiallyById,
  updateTopConfigPartially,
  editItemHtmlMap,
  EditItemValues,
  type PageAny,
  type PageCell,
  type PageDate,
  type PageName,
  type PageSeatNumber,
  type PageSubject,
  onPageCellsUpdatedEventArray,
  type Config,
} from './config';

import { exportConfigByBlob } from './blobHelper';
import { bindImportByUploadingFileChangeEvent, importByUploadingFile } from './importHelper';

/** @type {HTMLDivElement} <en_us>Lower on the page large row (report preview area row)</en_us><zh_cn>页面大行（报表预览区行）左侧</zh_cn><zh_tw>頁面大行（報表預覽區行）左側</zh_tw>*/
const previewRowLeft = document.getElementById('preview-row-left') as HTMLDivElement;
/** @type {HTMLIFrameElement} <en_us>Report Preview Area</en_us><zh_cn>报表预览区</zh_cn><zh_tw>報表預覽區</zh_tw>*/
const iframePreview = document.getElementById('iframe-preview') as HTMLIFrameElement;

/** @type {HTMLDivElement} <en_us>Configuration area configuration line: Work type configuration line</en_us><zh_cn>配置区配置行：作品类型配置行</zh_cn><zh_tw>配置區配置行：作品類型配置行</zh_tw>*/
const artworkPaperConfig = document.getElementById('artwork-paper-config') as HTMLDivElement;
/** @type {HTMLDivElement} <en_us>Configuration area configuration line: left page configuration line</en_us><zh_cn>配置区配置行：左页配置行</zh_cn><zh_tw>配置區配置行：左頁配置行</zh_tw>*/
const leftPageConfig = document.getElementById('left-page-config') as HTMLDivElement;
/** @type {HTMLDivElement} <en_us>Configuration area configuration line: Right page configuration line</en_us><zh_cn>配置区配置行：右页配置行</zh_cn><zh_tw>配置區配置行：右頁配置行</zh_tw>*/
const rightPageConfig = document.getElementById('right-page-config') as HTMLDivElement;

/** @type {HTMLSelectElement} <en_us>Configuration area, work type drop-down list control</en_us><zh_cn>配置区，作品类型下拉列表控件</zh_cn><zh_tw>配置區，作品類型下拉列表控件</zh_tw>*/
const artworkKind = document.getElementById('artwork-kind') as HTMLSelectElement;
/** @type {HTMLInputElement} <en_us>Configuration area, file name</en_us><zh_cn>配置区，文件名</zh_cn><zh_tw>配置區，文件名</zh_tw>*/
const filename = document.getElementById('filename') as HTMLInputElement;

/** @type {HTMLInputElement} <en_us>Configuration area, page title, name, seat number, date and word color (type=color)</en_us><zh_cn>配置区，页面标题、姓名、座号、日期字色（type=color）</zh_cn><zh_tw>配置區，頁面標題、姓名、座號、日期字色（type=color）</zh_tw>*/
const fontColor = document.getElementById('font-color') as HTMLInputElement;
/** @type {HTMLInputElement} <en_us>Configuration area, field character frame color (type=color)</en_us><zh_cn>配置区，田字格外框颜色（type=color）</zh_cn><zh_tw>配置區，田字格外框顏色（type=color）</zh_tw>*/
const outerBorderColor = document.getElementById('outer-border-color') as HTMLInputElement;
/** @type {HTMLInputElement} <en_us>Configuration area, crosshair color (type=color) in the field grid</en_us><zh_cn>配置区，田字格内十字线颜色（type=color）</zh_cn><zh_tw>配置區，田字格內十字線顏色（type=color）</zh_tw>*/
const innerBorderColor = document.getElementById('inner-border-color') as HTMLInputElement;
/** @type {HTMLSelectElement} <en_us>Configuration area, right page date type drop-down list control</en_us><zh_cn>配置区，右页日期类型下拉列表控件</zh_cn><zh_tw>配置區，右頁日期類型下拉列表控件</zh_tw>*/
const sizeLength = document.getElementById('size-length') as HTMLSelectElement;
/** @type {HTMLInputElement} <en_us>Configuration area, work paper border width (type=number)</en_us><zh_cn>配置区，作品纸边框宽度（type=number）</zh_cn><zh_tw>配置區，作品紙邊框寬度（type=number）</zh_tw>*/
const colCount = document.getElementById('col-count') as HTMLInputElement;
/** @type {HTMLInputElement} <en_us>Configuration area, work paper border width (type=number)</en_us><zh_cn>配置区，作品纸边框宽度（type=number）</zh_cn><zh_tw>配置區，作品紙邊框寬度（type=number）</zh_tw>*/
const rowCount = document.getElementById('row-count') as HTMLInputElement;
/** file */
/** @type {HTMLInputElement} <en_us>Configuration area, work paper background image upload control (type=file)</en_us><zh_cn>配置区，作品纸背景图上传控件（type=file）</zh_cn><zh_tw>配置區，作品紙背景圖上傳控件（type=file）</zh_tw>*/
const artworkPaperImageFile = document.getElementById('artwork-paper-image-file') as HTMLInputElement;
/** @type {HTMLImageElement} <en_us>Configuration area, preview of the work paper background picture</en_us><zh_cn>配置区，作品纸背景图预览</zh_cn><zh_tw>配置區，作品紙背景圖預覽</zh_tw>*/
const artworkPaperImage = document.getElementById('artwork-paper-image') as HTMLImageElement;
/** color */
/** @type {HTMLInputElement} <en_us>Configuration area, work paper border color (type=color)</en_us><zh_cn>配置区，作品纸边框颜色（type=color）</zh_cn><zh_tw>配置區，作品紙邊框顏色（type=color）</zh_tw>*/
const artworkPaperBorderColor = document.getElementById('artwork-paper-border-color') as HTMLInputElement;
/** @type {HTMLInputElement} <en_us>Configuration area, work paper border width (type=number)</en_us><zh_cn>配置区，作品纸边框宽度（type=number）</zh_cn><zh_tw>配置區，作品紙邊框寬度（type=number）</zh_tw>*/
const artworkPaperBorderLineWidth = document.getElementById('artwork-paper-border-line-width') as HTMLInputElement;

/** @type {HTMLInputElement} <en_us>Configuration area, whether the left page (if there is no left or left page, it is the whole page) title displays a check box (type=checkbox)</en_us><zh_cn>配置区，左页（如果不分左右页，则为整页）标题是否显示复选框（type=checkbox）</zh_cn><zh_tw>配置區，左頁（如果不分左右頁，則為整頁）標題是否顯示複選框（type=checkbox）</zh_tw>*/
const leftPageSubjectIsShow = document.getElementById('left-page-subject-is-show') as HTMLInputElement;
/** @type {HTMLInputElement} <en_us>Configuration area, left page (if there is no left or right page, it is the whole page) title input control</en_us><zh_cn>配置区，左页（如果不分左右页，则为整页）标题输入控件</zh_cn><zh_tw>配置區，左頁（如果不分左右頁，則為整頁）標題輸入控件</zh_tw>*/
const leftPageSubject = document.getElementById('left-page-subject') as HTMLInputElement;
/** @type {HTMLInputElement} <en_us>Configuration area, whether the name of the left page (if there is no left or left page, it is the whole page) will display the check box (type=checkbox)</en_us><zh_cn>配置区，左页（如果不分左右页，则为整页）姓名是否显示复选框（type=checkbox）</zh_cn><zh_tw>配置區，左頁（如果不分左右頁，則為整頁）姓名是否顯示複選框（type=checkbox）</zh_tw>*/
const leftPageNameIsShow = document.getElementById('left-page-name-is-show') as HTMLInputElement;
/** @type {HTMLInputElement} <en_us>Configuration area, whether the seat number of the left page (if there is no left or left page, it is the whole page) will display the check box (type=checkbox)</en_us><zh_cn>配置区，左页（如果不分左右页，则为整页）座号是否显示复选框（type=checkbox）</zh_cn><zh_tw>配置區，左頁（如果不分左右頁，則為整頁）座號是否顯示複選框（type=checkbox）</zh_tw>*/
const leftPageSeatNumberIsShow = document.getElementById('left-page-seat-number-is-show') as HTMLInputElement;
/** @type {HTMLInputElement} <en_us>Configuration area, whether the left page (if there is no left or left page, it is the whole page) date is displayed (type=checkbox)</en_us><zh_cn>配置区，左页（如果不分左右页，则为整页）日期是否显示复选框（type=checkbox）</zh_cn><zh_tw>配置區，左頁（如果不分左右頁，則為整頁）日期是否顯示複選框（type=checkbox）</zh_tw>*/
const leftPageDateIsShow = document.getElementById('left-page-date-is-show') as HTMLInputElement;
/** @type {HTMLSelectElement} <en_us>Configuration area, left page (if there is no left and right page, it is the whole page) Date type drop-down list control</en_us><zh_cn>配置区，左页（如果不分左右页，则为整页）日期类型下拉列表控件</zh_cn><zh_tw>配置區，左頁（如果不分左右頁，則為整頁）日期類型下拉列表控件</zh_tw>*/
const leftPageDateKind = document.getElementById('left-page-date-kind') as HTMLSelectElement;
/** @type {HTMLInputElement} <en_us>Configuration area, left page (if there is no left or right page, it is the whole page) date selection or input control</en_us><zh_cn>配置区，左页（如果不分左右页，则为整页）日期选择或输入控件</zh_cn><zh_tw>配置區，左頁（如果不分左右頁，則為整頁）日期選擇或輸入控件</zh_tw>*/
const leftPageDate = document.getElementById('left-page-date') as HTMLInputElement;

/** @type {HTMLInputElement} <en_us>Configuration area, whether checkbox is displayed on the title of the right page (type=checkbox)</en_us><zh_cn>配置区，右页标题是否显示复选框（type=checkbox）</zh_cn><zh_tw>配置區，右頁標題是否顯示複選框（type=checkbox）</zh_tw>*/
const rightPageSubjectIsShow = document.getElementById('right-page-subject-is-show') as HTMLInputElement;
/** @type {HTMLInputElement} <en_us>Configuration area, right page title input control</en_us><zh_cn>配置区，右页标题输入控件</zh_cn><zh_tw>配置區，右頁標題輸入控件</zh_tw>*/
const rightPageSubject = document.getElementById('right-page-subject') as HTMLInputElement;
/** @type {HTMLInputElement} <en_us>Configuration area, whether to display the check box on the right page name (type=checkbox)</en_us><zh_cn>配置区，右页姓名是否显示复选框（type=checkbox）</zh_cn><zh_tw>配置區，右頁姓名是否顯示複選框（type=checkbox）</zh_tw>*/
const rightPageNameIsShow = document.getElementById('right-page-name-is-show') as HTMLInputElement;
/** @type {HTMLInputElement} <en_us>Configuration area, whether to display the check box on the right page seat number (type=checkbox)</en_us><zh_cn>配置区，右页座号是否显示复选框（type=checkbox）</zh_cn><zh_tw>配置區，右頁座號是否顯示複選框（type=checkbox）</zh_tw>*/
const rightPageSeatNumberIsShow = document.getElementById('right-page-seat-number-is-show') as HTMLInputElement;
/** @type {HTMLInputElement} <en_us>Configuration area, whether to display the check box on the right page date (type=checkbox)</en_us><zh_cn>配置区，右页日期是否显示复选框（type=checkbox）</zh_cn><zh_tw>配置區，右頁日期是否顯示複選框（type=checkbox）</zh_tw>*/
const rightPageDateIsShow = document.getElementById('right-page-date-is-show') as HTMLInputElement;
/** @type {HTMLSelectElement} <en_us>Configuration area, right page date type drop-down list control</en_us><zh_cn>配置区，右页日期类型下拉列表控件</zh_cn><zh_tw>配置區，右頁日期類型下拉列表控件</zh_tw>*/
const rightPageDateKind = document.getElementById('right-page-date-kind') as HTMLSelectElement;
/** @type {HTMLInputElement} <en_us>Configuration area, right page date selection or input control</en_us><zh_cn>配置区，右页日期选择或输入控件</zh_cn><zh_tw>配置區，右頁日期選擇或輸入控件</zh_tw>*/
const rightPageDate = document.getElementById('right-page-date') as HTMLInputElement;

/**
 * <en_us>Event processing: change of work type</en_us>
 * <zh_cn>事件处理：作品类型变更</zh_cn>
 * <zh_tw>事件處理：作品類型變更</zh_tw>
 *
 * @param {Event} e <en_us>Project type change event object</en_us><zh_cn>作品类型变更事件对象</zh_cn><zh_tw>作品類型變更事件對象</zh_tw>
 */
function handleChangeArtworkKind(e: Event) {
  e && e.preventDefault();
  const value = artworkKind.value;

  initConfigByArtworkKind(value as ArtworkKind);

  onTopConfigUpdated();
}
artworkKind.addEventListener('change', handleChangeArtworkKind);
setTimeout(() => {
  handleChangeArtworkKind(null as unknown as Event);
}, 100);

// <en_us>Convert the elements of the work type option array into the option object and merge them into the option list of the work type drop-down list</en_us>
// <zh_cn>将作品类型选项数组的元素转option对象后合并到作品类型下拉列表的选项清单中</zh_cn>
// <zh_tw>將作品類型選項數組的元素轉option對像後合併到作品類型下拉列表的選項清單中</zh_tw>
artworkKindOptions.forEach(({ label, value }: { label: string; value: string }) => {
  const optionElement = document.createElement('option');
  optionElement.value = value;
  optionElement.innerHTML = label;

  artworkKind.appendChild(optionElement);
});

// <en_us>Binding event: File name input box value change</en_us>
// <zh_cn>绑定事件：文件名输入框值变更</zh_cn>
// <zh_tw>綁定事件：文件名輸入框值變更</zh_tw>
filename.addEventListener('change', () => {
  updateConfigPartially({ filename });
});

/**
 * <en_us>Initialize configuration through work type</en_us>
 * <zh_cn>通过作品类型初始化配置</zh_cn>
 * <zh_tw>通過作品類型初始化配置</zh_tw>
 *
 * @param {ArtworkKind} artworkKind <en_us>Project Type</en_us><zh_cn>作品类型</zh_cn><zh_tw>作品類型</zh_tw>
 * @param {(Config | undefined)} [newConfig=undefined] <en_us>New configuration</en_us><zh_cn>新配置</zh_cn><zh_tw>新配置</zh_tw>
 */
function initConfigByArtworkKind(artworkKind: ArtworkKind, newConfig: Config | undefined = undefined) {
  if (newConfig) {
    artworkKind = newConfig.artworkKind;
  }
  switch (artworkKind) {
    case ArtworkKind.A4_landscape_01:
    case ArtworkKind.A4_portrait_01:
      artworkPaperConfig.style.display = 'flex';

      leftPageConfig.style.display = 'none';
      rightPageConfig.style.display = 'none';
      break;
    case ArtworkKind.A4_landscape_02:
    case ArtworkKind.A4_landscape_03:
      artworkPaperConfig.style.display = 'none';
      leftPageConfig.style.display = 'none';
      rightPageConfig.style.display = 'none';
      break;
    case ArtworkKind.A4_landscape_04:
      leftPageConfig.style.display = 'flex';
      rightPageConfig.style.display = 'flex';

      artworkPaperConfig.style.display = 'none';
      break;
    default:
      artworkPaperConfig.style.display = 'none';
      leftPageConfig.style.display = 'none';
      rightPageConfig.style.display = 'none';
      break;
  }

  config.artworkKind = artworkKind;

  if (newConfig) {
    config.editItemHtml = newConfig.editItemHtml;

    config.filename = newConfig.filename;
    config.title = newConfig.title;
    config.css = newConfig.css;
    config.html = newConfig.html;

    config.idToDataMap = JSON.parse(JSON.stringify(newConfig.idToDataMap));
    config.idToValueMap = JSON.parse(JSON.stringify(newConfig.idToValueMap));
  } else {
    config.editItemHtml = editItemHtmlMap[artworkKind];
    config.filename = '';

    config.idToValueMap['font-color'] = Default.FontColor;
    config.idToValueMap['outer-border-color'] = Default.OuterBorderColor;
    config.idToValueMap['inner-border-color'] = Default.InnerBorderColor;
    config.idToValueMap['size-length'] = Default.SizeLength;

    switch (artworkKind) {
      case ArtworkKind.A4_landscape_01:
      case ArtworkKind.A4_portrait_01:
        config.idToValueMap['artwork-paper-image-file'] = Default.ArtworkPaperImageFile;
        config.idToValueMap['artwork-paper-image'] = Default.ArtworkPaperImage;
        config.idToValueMap['artwork-paper-border-color'] = Default.ArtworkPaperBorderColor;
        config.idToValueMap['artwork-paper-border-line-width'] = Default.ArtworkPaperBorderLineWidth;
        break;

      case ArtworkKind.A4_landscape_02:
        config.idToValueMap['row-count'] = 14;
        config.idToValueMap['col-count'] = 18;
        break;

      case ArtworkKind.A4_landscape_03:
        config.idToValueMap['row-count'] = 13;
        config.idToValueMap['col-count'] = 9;
        break;

      case ArtworkKind.A4_landscape_04:
        config.idToValueMap['row-count'] = 12;
        config.idToValueMap['col-count'] = 9;

        config.idToDataMap['left-page-subject'] = {
          isShow: Default.LeftPageDateIsShow,
          text: Default.LeftPageSubject,
        } as PageSubject as PageAny;
        config.idToDataMap['left-page-name'] = {
          isShow: Default.LeftPageNameIsShow,
        } as PageName as PageAny;
        config.idToDataMap['left-page-seat-number'] = {
          isShow: Default.LeftPageSeatNumberIsShow,
        } as PageSeatNumber as PageAny;
        config.idToDataMap['left-page-date'] = {
          isShow: Default.LeftPageDateIsShow,
          kind: Default.LeftPageDateKind,
          date: Default.LeftPageDate,
        } as PageDate as PageAny;
        if ('left-page-cells' in config.idToValueMap && config.idToValueMap['left-page-cells'].length) {
          config.idToValueMap['left-page-cells'].length = 0;
        } else {
          config.idToValueMap['left-page-cells'] = [];
        }
        leftPageSubject.value = Default.LeftPageSubject;

        config.idToDataMap['right-page-subject'] = {
          isShow: Default.RightPageDateIsShow,
          text: Default.RightPageSubject,
        } as PageSubject as PageAny;
        config.idToDataMap['right-page-name'] = {
          isShow: Default.RightPageNameIsShow,
        } as PageName as PageAny;
        config.idToDataMap['right-page-seat-number'] = {
          isShow: Default.RightPageSeatNumberIsShow,
        } as PageSeatNumber as PageAny;
        config.idToDataMap['right-page-date'] = {
          isShow: Default.RightPageDateIsShow,
          kind: Default.RightPageDateKind,
          date: Default.RightPageDate,
        } as PageDate as PageAny;
        config.idToValueMap['right-page-cells'] = [];
        if ('right-page-cells' in config.idToValueMap && config.idToValueMap['right-page-cells'].length) {
          config.idToValueMap['right-page-cells'].length = 0;
        } else {
          config.idToValueMap['right-page-cells'] = [];
        }
        rightPageSubject.value = Default.RightPageSubject;

        config.idToDataMap[EditItemValues.LeftPageSubject] = {
          id: EditItemValues.LeftPageSubject,
          isShow: true,
          text: Default.LeftPageSubject,
        } as PageSubject as unknown as PageAny;
        config.idToDataMap[EditItemValues.LeftPageName] = {
          id: EditItemValues.LeftPageName,
          isShow: true,
        } as PageName as unknown as PageAny;
        config.idToDataMap[EditItemValues.LeftPageSeatNumber] = {
          id: EditItemValues.LeftPageSeatNumber,
          isShow: true,
        } as PageSeatNumber as unknown as PageAny;
        config.idToDataMap[EditItemValues.LeftPageDate] = {
          id: EditItemValues.LeftPageDate,
          isShow: true,
          date: Default.LeftPageDate,
          kind: Default.LeftPageDateKind,
        } as PageDate as unknown as PageAny;
        config.idToDataMap[EditItemValues.LeftPageCell] = {
          id: EditItemValues.LeftPageCell,
          col: config.idToValueMap['col-count'],
          row: config.idToValueMap['row-count'],
          image: '',
        } as PageCell as unknown as PageAny;

        config.idToDataMap[EditItemValues.RightPageSubject] = {
          id: EditItemValues.RightPageSubject,
          isShow: true,
          text: Default.RightPageSubject,
        } as PageSubject as unknown as PageAny;
        config.idToDataMap[EditItemValues.RightPageName] = {
          id: EditItemValues.RightPageName,
          isShow: true,
        } as PageName as unknown as PageAny;
        config.idToDataMap[EditItemValues.RightPageSeatNumber] = {
          id: EditItemValues.RightPageSeatNumber,
          isShow: true,
        } as PageSeatNumber as unknown as PageAny;
        config.idToDataMap[EditItemValues.RightPageDate] = {
          id: EditItemValues.RightPageDate,
          isShow: true,
          date: Default.RightPageDate,
          kind: Default.RightPageDateKind,
        } as PageDate as unknown as PageAny;
        config.idToDataMap[EditItemValues.RightPageCell] = {
          id: EditItemValues.RightPageCell,
          col: config.idToValueMap['col-count'],
          row: config.idToValueMap['row-count'],
          image: '',
        } as PageCell as unknown as PageAny;

        break;

      default:
        break;
    }
  }

  fontColor.value = config.idToValueMap['font-color'];
  outerBorderColor.value = config.idToValueMap['outer-border-color'];
  innerBorderColor.value = config.idToValueMap['inner-border-color'];
  sizeLength.value = config.idToValueMap['size-length'];
  handleSizeLengthChanged(sizeLength.value);

  const rowCountValue = config.idToValueMap['row-count'];
  const colCountValue = config.idToValueMap['col-count'];
  rowCount.value = rowCountValue;
  colCount.value = colCountValue;

  const leftPageCells = config.idToValueMap['left-page-cells'];
  const rightPageCells = config.idToValueMap['right-page-cells'];

  if (leftPageCells.length) {
    leftPageCells.length = 0;
  }
  if (rightPageCells.length) {
    rightPageCells.length = 0;
  }

  for (let rowIndex = 1; rowIndex <= rowCountValue; ++rowIndex) {
    for (let colIndex = 1; colIndex <= colCountValue; ++colIndex) {
      leftPageCells.push({
        id: `left-page-cell-r${rowIndex}c${colIndex}`,
        row: rowIndex,
        col: colIndex,
        image: '',
      } as PageCell);

      rightPageCells.push({
        id: `right-page-cell-r${rowIndex}c${colIndex}`,
        row: rowIndex,
        col: colIndex,
        image: '',
      } as PageCell);
    }
  }
}

/**
 * <en_us>Binding event: "Set page title text button click" event</en_us>
 * <zh_cn>绑定事件：“设置页面标题文本按钮点击”事件</zh_cn>
 * <zh_tw>綁定事件：“設置頁面標題文本按鈕點擊”事件</zh_tw>
 *
 * @param {HTMLInputElement} element <en_us>Input box controls affected by buttons</en_us><zh_cn>按钮所影响的输入框控件</zh_cn><zh_tw>按鈕所影響的輸入框控件</zh_tw>
 * @param {string} className <en_us>button class, used to batch bind corresponding buttons</en_us><zh_cn>按钮class，用于批量绑定相应按钮</zh_cn><zh_tw>按鈕class，用於批量綁定相應按鈕</zh_tw>
 */
function bindSetPageSubjectButtonEvents(element: HTMLInputElement, className: string) {
  /**
   * <en_us>Event: Button click</en_us>
   * <zh_cn>事件：按钮点击</zh_cn>
   * <zh_tw>事件：按鈕點擊</zh_tw>
   *
   * @param {Event} e <en_us>Button click event object</en_us><zh_cn>按钮点击事件对象</zh_cn><zh_tw>按鈕點擊事件對象</zh_tw>
   */
  function event(e: Event) {
    const newValue = (e.target as HTMLButtonElement).innerHTML;
    element.value = newValue;

    const id = element.getAttribute('id') as string;

    // <en_us>There is a special logic here: when modifying the title text, if the title is currently set to not display, it will be automatically set to display the title</en_us>
    // <zh_cn>这里有个特殊逻辑：当修改标题文本时，如果当前设置为不显示标题，则自动设置为显示标题</zh_cn>
    // <zh_tw>這裡有個特殊邏輯：當修改標題文本時，如果當前設置為不顯示標題，則自動設置為顯示標題</zh_tw>
    (document.getElementById(id.concat('-is-show')) as HTMLInputElement).checked = true;
    updateConfigPartiallyById(id, { isShow: true, text: newValue }, ConfigUpdateSource.ConfigArea);
  }

  const leftPageSubjectSetButtonCollection = document.getElementsByClassName(className);
  const leftPageSubjectSetButtonCollectionLength = leftPageSubjectSetButtonCollection.length;
  for (let i = 0; i < leftPageSubjectSetButtonCollectionLength; ++i) {
    (leftPageSubjectSetButtonCollection.item(i) as HTMLButtonElement).addEventListener('click', event);
  }
}
// <en_us>Bind the title setting button of left and right pages at the same time</en_us>
// <zh_cn>同时绑定左右页的标题设置按钮</zh_cn>
// <zh_tw>同時綁定左右頁的標題設置按鈕</zh_tw>
bindSetPageSubjectButtonEvents(leftPageSubject, 'left-page-subject-set-button');
bindSetPageSubjectButtonEvents(rightPageSubject, 'right-page-subject-set-button');

/** @type {HTMLButtonElement} <en_us>Print button</en_us><zh_cn>打印按钮</zh_cn><zh_tw>打印按鈕</zh_tw>*/
const printButton = document.getElementById('print-button') as HTMLButtonElement;
/** @type {HTMLButtonElement} <en_us>Save as pdf button</en_us><zh_cn>另存为pdf按钮</zh_cn><zh_tw>另存為pdf按鈕</zh_tw>*/
const saveAsPdfButton = document.getElementById('save-as-pdf-button') as HTMLButtonElement;
/** @type {HTMLButtonElement} <en_us>Export button</en_us><zh_cn>导出按钮</zh_cn><zh_tw>導出按鈕</zh_tw>*/
const exportButton = document.getElementById('export-button') as HTMLButtonElement;
/** @type {HTMLButtonElement} <en_us>Import button</en_us><zh_cn>导入按钮</zh_cn><zh_tw>導入按鈕</zh_tw>*/
const importButton = document.getElementById('import-button') as HTMLButtonElement;

/**
 * <en_us>Event Handler: Print</en_us>
 * <zh_cn>事件处理程序：打印</zh_cn>
 * <zh_tw>事件處理程序：打印</zh_tw>
 *
 */
function handlePrint() {
  interactionWindow.print();
}
printButton.addEventListener('click', handlePrint);

/**
 * <en_us>Event handler: Save as pdf</en_us>
 * <zh_cn>事件处理程序：另存为pdf</zh_cn>
 * <zh_tw>事件處理程序：另存為pdf</zh_tw>
 *
 */
async function handleSaveAsPdfSync() {
  const artworkKind = config.artworkKind;
  const isLandscape = artworkKind.includes('_landscape_');

  const paperSize = artworkKind.split('_')[0];

  const { title } = config;
  messageBridge.Message = {
    command: OuterPageCommand.SaveAsPdf,
    message: JSON.stringify({
      isLandscape,
      paperSize,
      title,
    }),
  };
}
saveAsPdfButton.addEventListener('click', handleSaveAsPdfSync);

/**
 * <en_us>Event Handler: Export Configuration</en_us>
 * <zh_cn>事件处理程序：导出配置</zh_cn>
 * <zh_tw>事件處理程序：導出配置</zh_tw>
 *
 */
function handleExport() {
  const configFilename = `CalligraphyTools_${getNowFilenamePostfix()}.json`;
  exportConfigByBlob(config, configFilename);
}
exportButton.addEventListener('click', handleExport);

// <en_us>Binding Event: Configuration file upload button value change event.
 parse the content of the uploaded configuration file and assign it to the config object, and further set the configuration area and editing area, generate reports, etc.</en_us>
// <zh_cn>绑定事件：配置文件上传按钮值改变事件。将所上传的配置文件的内容解析后赋值给config对象，并进一步设置配置区、编辑区，再生成报表等</zh_cn>
// <zh_tw>綁定事件：配置文件上傳按鈕值改變事件。
將所上傳的配置文件的內容解析後賦值給config對象，並進一步設置配置區、編輯區，再生成報表等</zh_tw>
bindImportByUploadingFileChangeEvent((newConfig: Config) => setConfig(newConfig));

/**
 * <en_us>Event handler: Upload configuration file</en_us>
 * <zh_cn>事件处理程序：上传配置文件</zh_cn>
 * <zh_tw>事件處理程序：上傳配置文件</zh_tw>
 *
 */
function handleImport() {
  importByUploadingFile();
}
importButton.addEventListener('click', handleImport);

/**
 * <en_us>Reset the configuration area to default value</en_us>
 * <zh_cn>重置配置区到默认值</zh_cn>
 * <zh_tw>重置配置區到默認值</zh_tw>
 *
 */
function resetConfigArea() {
  leftPageSubjectIsShow.checked = Default.LeftPageSubjectIsShow;
  leftPageSubject.value = Default.LeftPageSubject;
  leftPageNameIsShow.checked = Default.LeftPageNameIsShow;
  leftPageSeatNumberIsShow.checked = Default.LeftPageSeatNumberIsShow;
  leftPageDateIsShow.checked = Default.LeftPageDateIsShow;
  leftPageDateKind.value = Default.LeftPageDateKind;
  leftPageDate.value = Default.LeftPageDate;

  rightPageSubjectIsShow.checked = Default.RightPageSubjectIsShow;
  rightPageSubject.value = Default.RightPageSubject;
  rightPageNameIsShow.checked = Default.RightPageNameIsShow;
  rightPageSeatNumberIsShow.checked = Default.RightPageSeatNumberIsShow;
  rightPageDateIsShow.checked = Default.RightPageDateIsShow;
  rightPageDateKind.value = Default.RightPageDateKind;
  rightPageDate.value = Default.RightPageDate;

  outerBorderColor.value = Default.OuterBorderColor;
  innerBorderColor.value = Default.InnerBorderColor;
  sizeLength.value = Default.SizeLength;

  colCount.value = Default.ColCount;
  rowCount.value = Default.RowCount;

  artworkPaperImageFile.value = Default.ArtworkPaperImageFile;
  artworkPaperImage.src = Default.ArtworkPaperImage;
  artworkPaperBorderColor.value = Default.ArtworkPaperBorderColor;
  artworkPaperBorderLineWidth.value = Default.ArtworkPaperBorderLineWidth;
}
resetConfigArea();

/**
 * <en_us>Bind a series of events</en_us>
 * <zh_cn>绑定一系列事件</zh_cn>
 * <zh_tw>綁定一系列事件</zh_tw>
 *
 */
function bindEvents() {
  /**
   * <en_us>Get the id prefix of the specified element</en_us>
   * <zh_cn>获取指定元素的id前缀</zh_cn>
   * <zh_tw>獲取指定元素的id前綴</zh_tw>
   *
   * @param {HTMLElement} element <en_us>To get the HTML element prefix of the element id</en_us><zh_cn>要获取元素id前缀的HTML元素</zh_cn><zh_tw>要獲取元素id前綴的HTML元素</zh_tw>
   * @return {string} <en_us>Specify the id prefix of the element</en_us><zh_cn>指定元素的id前缀</zh_cn><zh_tw>指定元素的id前綴</zh_tw>
   */
  function getElementIdPrefix(element: HTMLElement): string {
    const id = element.getAttribute('id') as string;
    if (id.endsWith('-is-show')) {
      return id.replace('-is-show', '');
    }
    if (id.endsWith('-date-kind')) {
      return id.replace('-date-kind', '-date');
    }

    return id;
  }

  leftPageDateKind.innerHTML = dateKindSelectElementHtml;
  rightPageDateKind.innerHTML = dateKindSelectElementHtml;

  leftPageSubjectIsShow.addEventListener('change', (e: Event) => {
    const element = e.target as HTMLInputElement;

    updateConfigPartiallyById(getElementIdPrefix(element), { isShow: element.checked }, ConfigUpdateSource.ConfigArea);
  });

  leftPageSubject.addEventListener('change', (e: Event) => {
    const element = e.target as HTMLInputElement;

    updateConfigPartiallyById(getElementIdPrefix(element), { text: element.value }, ConfigUpdateSource.ConfigArea);
  });
  leftPageNameIsShow.addEventListener('change', (e: Event) => {
    const element = e.target as HTMLInputElement;

    updateConfigPartiallyById(getElementIdPrefix(element), { isShow: element.checked }, ConfigUpdateSource.ConfigArea);
  });

  leftPageSeatNumberIsShow.addEventListener('change', (e: Event) => {
    const element = e.target as HTMLInputElement;

    updateConfigPartiallyById(getElementIdPrefix(element), { isShow: element.checked }, ConfigUpdateSource.ConfigArea);
  });

  leftPageDateIsShow.addEventListener('change', (e: Event) => {
    const element = e.target as HTMLInputElement;

    updateConfigPartiallyById(getElementIdPrefix(element), { isShow: element.checked }, ConfigUpdateSource.ConfigArea);
  });

  leftPageDateKind.addEventListener('change', (e: Event) => {
    const element = e.target as HTMLSelectElement;

    updateConfigPartiallyById(getElementIdPrefix(element), { kind: element.value }, ConfigUpdateSource.ConfigArea);
  });

  leftPageDate.addEventListener('change', (e: Event) => {
    const element = e.target as HTMLInputElement;

    updateConfigPartiallyById(getElementIdPrefix(element), { date: element.value }, ConfigUpdateSource.ConfigArea);
  });

  rightPageSubjectIsShow.addEventListener('change', (e: Event) => {
    const element = e.target as HTMLInputElement;

    updateConfigPartiallyById(getElementIdPrefix(element), { isShow: element.checked }, ConfigUpdateSource.ConfigArea);
  });

  rightPageSubject.addEventListener('change', (e: Event) => {
    const element = e.target as HTMLInputElement;

    updateConfigPartiallyById(getElementIdPrefix(element), { text: element.value }, ConfigUpdateSource.ConfigArea);
  });
  rightPageNameIsShow.addEventListener('change', (e: Event) => {
    const element = e.target as HTMLInputElement;

    updateConfigPartiallyById(getElementIdPrefix(element), { isShow: element.checked }, ConfigUpdateSource.ConfigArea);
  });

  rightPageSeatNumberIsShow.addEventListener('change', (e: Event) => {
    const element = e.target as HTMLInputElement;

    updateConfigPartiallyById(getElementIdPrefix(element), { isShow: element.checked }, ConfigUpdateSource.ConfigArea);
  });

  rightPageDateIsShow.addEventListener('change', (e: Event) => {
    const element = e.target as HTMLInputElement;

    updateConfigPartiallyById(getElementIdPrefix(element), { isShow: element.checked }, ConfigUpdateSource.ConfigArea);
  });

  rightPageDateKind.addEventListener('change', (e: Event) => {
    const element = e.target as HTMLSelectElement;

    updateConfigPartiallyById(getElementIdPrefix(element), { kind: element.value }, ConfigUpdateSource.ConfigArea);
  });

  rightPageDate.addEventListener('change', (e: Event) => {
    const element = e.target as HTMLInputElement;

    updateConfigPartiallyById(getElementIdPrefix(element), { date: element.value }, ConfigUpdateSource.ConfigArea);
  });

  // updateTopConfigPartially
  fontColor.addEventListener('change', (e: Event) => {
    const element = e.target as HTMLInputElement;

    updateTopConfigPartially(getElementIdPrefix(element), element.value);
  });
  outerBorderColor.addEventListener('change', (e: Event) => {
    const element = e.target as HTMLInputElement;

    updateTopConfigPartially(getElementIdPrefix(element), element.value);
  });
  innerBorderColor.addEventListener('change', (e: Event) => {
    const element = e.target as HTMLInputElement;

    updateTopConfigPartially(getElementIdPrefix(element), element.value);
  });
  sizeLength.addEventListener('change', (e: Event) => {
    const element = e.target as HTMLSelectElement;

    const value = element.value;
    handleSizeLengthChanged(value);

    updateTopConfigPartially(getElementIdPrefix(element), value);
  });

  artworkPaperBorderColor.addEventListener('change', (e: Event) => {
    const element = e.target as HTMLInputElement;

    updateTopConfigPartially(getElementIdPrefix(element), element.value);
  });
  artworkPaperBorderLineWidth.addEventListener('change', (e: Event) => {
    const element = e.target as HTMLInputElement;

    updateTopConfigPartially(getElementIdPrefix(element), element.value);
  });

  bindUploadImageElement(artworkPaperImageFile, (base64) => {
    artworkPaperImage.src = base64;
    updateTopConfigPartially('artwork-paper-image', base64);
  });

  colCount.addEventListener('change', (e: Event) => {
    const element = e.target as HTMLInputElement;
    ensureExistPageCells();

    updateTopConfigPartially(getElementIdPrefix(element), element.value);
  });
  rowCount.addEventListener('change', (e: Event) => {
    const element = e.target as HTMLInputElement;
    ensureExistPageCells();

    updateTopConfigPartially(getElementIdPrefix(element), element.value);
  });
}
bindEvents();

/**
 * <en_us>Event handler: side length change</en_us>
 * <zh_cn>事件处理程序：边长改变</zh_cn>
 * <zh_tw>事件處理程序：邊長改變</zh_tw>
 *
 * @param {string} value <en_us>New side length</en_us><zh_cn>新的边长</zh_cn><zh_tw>新的邊長</zh_tw>
 */
function handleSizeLengthChanged(value: string) {
  const sizeLengthMm: number = parseFloat(value) * (value.includes('cm') ? 10 : 1);

  let isWholePage = false;
  switch (config.artworkKind) {
    case ArtworkKind.A4_landscape_01:
    case ArtworkKind.A4_landscape_02:
    case ArtworkKind.A4_portrait_01:
      isWholePage = true;
      break;
    default:
      break;
  }

  let hasSubjectAndNameRow = false;
  switch (config.artworkKind) {
    case ArtworkKind.A4_landscape_04:
      hasSubjectAndNameRow = true;
      break;
    default:
      break;
  }

  const maxColCount = Math.floor((297 - 3 * 2) / (isWholePage ? 1 : 2) / sizeLengthMm) - 1;
  colCount.setAttribute('max', maxColCount.toString());
  colCount.value = maxColCount.toString();
  config.idToValueMap['col-count'] = maxColCount;

  const maxRowCount = Math.floor((210 - (hasSubjectAndNameRow ? 30 : sizeLengthMm)) / sizeLengthMm);
  rowCount.setAttribute('max', maxRowCount.toString());
  rowCount.value = maxRowCount.toString();
  config.idToValueMap['row-count'] = maxRowCount;
}

/**
 * <en_us> Ensure that all required page grids exist in the left-page-cells and right-page-cells objects of the idToValueMap</en_us>
 * <zh_cn>确保配置idToValueMap的left-page-cells和right-page-cells两个对象中存在所有所需的页面格子</zh_cn>
 * <zh_tw>確保配置idToValueMap的left-page-cells和right-page-cells兩個對像中存在所有所需的頁面格子</zh_tw>
 *
 */
function ensureExistPageCells() {
  const colCountValue = parseInt(colCount.value);
  const rowCountValue = parseInt(rowCount.value);
  switch (config.artworkKind) {
    case ArtworkKind.A4_landscape_03:
    case ArtworkKind.A4_landscape_04:
      const leftPageCells = config.idToValueMap['left-page-cells'];
      const rightPageCells = config.idToValueMap['right-page-cells'];
      for (let rowIndex = 1; rowIndex <= rowCountValue; ++rowIndex) {
        for (let colIndex = 1; colIndex <= colCountValue; ++colIndex) {
          const leftPageCellId = `left-page-cell-r${rowIndex}c${colIndex}`;
          !leftPageCells.filter((o: { id: string }) => o.id === leftPageCellId).length &&
            leftPageCells.push({
              id: leftPageCellId,
              row: rowIndex,
              col: colIndex,
              image: '',
            } as PageCell);

          const rightPageCellId = `right-page-cell-r${rowIndex}c${colIndex}`;
          !rightPageCells.filter((o: { id: string }) => o.id === rightPageCellId).length &&
            rightPageCells.push({
              id: rightPageCellId,
              row: rowIndex,
              col: colIndex,
              image: '',
            } as PageCell);
        }
      }
      break;
    case ArtworkKind.A4_landscape_01:
    case ArtworkKind.A4_landscape_02:
    case ArtworkKind.A4_portrait_01:
      break;
    default:
      break;
  }
}

/** @type {string} <en_us>Two full-width spaces</en_us><zh_cn>两个全角空格</zh_cn><zh_tw>兩個全角空格</zh_tw>*/
const twoFullWidthSpaces = '　'.repeat(2);
/** @type {string} <en_us>Four full-width spaces</en_us><zh_cn>四个全角空格</zh_cn><zh_tw>四個全角空格</zh_tw>*/
const fourFullWidthSpaces = '　'.repeat(4);

/** @type {DPIHelper} <en_us>Millimeter and px unit conversion class</en_us><zh_cn>毫米与px单位换算类</zh_cn><zh_tw>毫米與px單位換算類</zh_tw>*/
const dpiHelper = new DPIHelper();
/** @type {number} <en_us>297mm corresponding to px value</en_us><zh_cn>297毫米对应px值</zh_cn><zh_tw>297毫米對應px值</zh_tw>*/
const px_297mm = dpiHelper.convertMmToPx(297);
/** @type {number} <en_us>210mm corresponding px value</en_us><zh_cn>210毫米对应px值</zh_cn><zh_tw>210毫米對應px值</zh_tw>*/
const px_210mm = dpiHelper.convertMmToPx(210);
/** @type {number} <en_us>Part width (px) on the left side of the preview line</en_us><zh_cn>预览行左侧部分宽度（px）</zh_cn><zh_tw>預覽行左側部分寬度（px）</zh_tw>*/
const previewRowLeftWidth = previewRowLeft.clientWidth;
/** @type {number} <en_us>The height of the left part of the preview line (px)</en_us><zh_cn>预览行左侧部分高度（px）</zh_cn><zh_tw>預覽行左側部分高度（px）</zh_tw>*/
const previewRowLeftHeight = previewRowLeft.clientHeight;
/** @type {number} <en_us>The ratio of the height (px) on the left side of the preview line to the px value corresponding to 210 mm</en_us><zh_cn>预览行左侧部分高度（px）与210毫米所对应px值的比值</zh_cn><zh_tw>預覽行左側部分高度（px）與210毫米所對應px值的比值</zh_tw>*/
const scalePortrait = previewRowLeftHeight / px_210mm;
/** @type {number} <en_us>The ratio of the width (px) on the left side of the preview line to the px value corresponding to 297 mm</en_us><zh_cn>预览行左侧部分宽度（px）与297毫米所对应px值的比值</zh_cn><zh_tw>預覽行左側部分寬度（px）與297毫米所對應px值的比值</zh_tw>*/
const scaleLandscape = previewRowLeftWidth / px_297mm;
/**
 * <en_us>Computing Configuration</en_us>
 * <zh_cn>计算配置</zh_cn>
 * <zh_tw>計算配置</zh_tw>
 *
 */
function computeConfig(): void {
  const filenameTrimed = config.filename.trim();

  let title = '';
  let isA4Portrait = false;
  switch (config.artworkKind) {
    case ArtworkKind.A4_landscape_01:
      title = '横向A4作品纸';
      break;
    case ArtworkKind.A4_landscape_02:
      title = '横向A4整页练习纸';
      break;
    case ArtworkKind.A4_landscape_03:
      title = '横向A4左右13×18';
      break;
    case ArtworkKind.A4_landscape_04:
      title = '横向A4左右带标题';
      break;
    case ArtworkKind.A4_portrait_01:
      isA4Portrait = true;
      title = '纵向A4作品纸';
      break;
    default:
      break;
  }

  config.title = `${filenameTrimed.length ? filenameTrimed : title}_${getNowFilenamePostfix()}`;

  const { css, html } = getCssAndHtmlByConfig();
  config.css = css;
  config.html = html;

  iframePreview.style.transformOrigin = '0 0';
  if (isA4Portrait) {
    iframePreview.style.width = '210mm';
    iframePreview.style.height = '297mm';
    iframePreview.style.transform = `scale(${scalePortrait})`;
  } else {
    iframePreview.style.width = '297mm';
    iframePreview.style.height = '210mm';
    iframePreview.style.transform = `scale(${scaleLandscape})`;
  }
}
/**
 * <en_us>Get svg html and related information (width and height expressed in millimeters) based on parameters</en_us>
 * <zh_cn>根据参数获取svg的html及相关信息（以毫米表示的宽高）</zh_cn>
 * <zh_tw>根據參數獲取svg的html及相關信息（以毫米表示的寬高）</zh_tw>
 *
 * @param {number} sizeLength <en_us>Side length (mm)</en_us><zh_cn>边长（毫米）</zh_cn><zh_tw>邊長（毫米）</zh_tw>
 * @param {number} rowCount <en_us>Line Number</en_us><zh_cn>行数</zh_cn><zh_tw>行數</zh_tw>
 * @param {number} colCount <en_us>Number of columns</en_us><zh_cn>列数</zh_cn><zh_tw>列數</zh_tw>
 * @param {string} outerBorderColor <en_us>Tianzi grid line color</en_us><zh_cn>田字格外框线颜色</zh_cn><zh_tw>田字格外框線顏色</zh_tw>
 * @param {string} innerBorderColor <en_us>Colour of cross-line in the field grid</en_us><zh_cn>田字格内十字线颜色</zh_cn><zh_tw>田字格內十字線顏色</zh_tw>
 * @param {string} _fontColor <en_us>Reserved text color</en_us><zh_cn>预留的文字颜色</zh_cn><zh_tw>預留的文字顏色</zh_tw>
 * @return {
 * {
 * <en_us>svg's html</en_us><zh_cn>svg的html</zh_cn><zh_tw>svg的html</zh_tw>
 * svgHtml: string;
 * <en_us>svg width (mm)</en_us><zh_cn>svg宽度（毫米）</zh_cn><zh_tw>svg寬度（毫米）</zh_tw>
 *  widthMM: number;
 * <en_us>svg height (mm)</en_us><zh_cn>svg高度（毫米）</zh_cn><zh_tw>svg高度（毫米）</zh_tw>
 *  heightMM: number
 * }
 * } <en_us>svg's html and related information (width and height expressed in millimeters)</en_us><zh_cn>svg的html及相关信息（以毫米表示的宽高）</zh_cn><zh_tw>svg的html及相關信息（以毫米表示的寬高）</zh_tw>
 */
function getSvgAndOtherInfo(
  sizeLength: number,
  rowCount: number,
  colCount: number,
  outerBorderColor: string,
  innerBorderColor: string,
  _fontColor: string
): { svgHtml: string; widthMM: number; heightMM: number } {
  const widthMM = sizeLength * colCount;
  const heightMM = sizeLength * rowCount;

  const svgOuterBorderStyle = `stroke:${outerBorderColor};stroke-width:0.5mm;`;
  const svgCellOuterBorderStyle = `stroke:${outerBorderColor};stroke-width:0.2mm;`;
  const svgCellInnerBorderStyle = `stroke:${innerBorderColor};stroke-width:0.1mm;`;

  let svgHtml = `<svg xmlns='http://www.w3.org/2000/svg' width='${widthMM}mm' height='${heightMM}mm' version='1.1'>
<line x1='0mm' x2='${widthMM}mm' y1='0mm' y2='0mm' style='${svgOuterBorderStyle}' />
<line x1='0mm' x2='${widthMM}mm' y1='${heightMM}mm' y2='${heightMM}mm' style='${svgOuterBorderStyle}' />
<line x1='0.1mm' x2='0.1mm' y1='0mm' y2='${heightMM - 0.1}mm' style='${svgOuterBorderStyle}' />
<line x1='${widthMM}mm' x2='${widthMM}mm' y1='0mm' y2='${heightMM}mm' style='${svgOuterBorderStyle}' />
`;

  // <en_us>Rough outer frame (vertical line)</en_us>
  // <zh_cn>粗外框（竖线）</zh_cn>
  // <zh_tw>粗外框（豎線）</zh_tw>
  for (let i = 1; i < colCount; ++i) {
    const X = sizeLength * i;
    svgHtml += `<line x1='${X}mm' x2='${X}mm' y1='0mm' y2='${heightMM}mm' style='${svgCellOuterBorderStyle}' />\n`;
  }
  svgHtml += '\n';

  // <en_us>Thick outer frame (horizontal line)</en_us>
  // <zh_cn>粗外框（横线）</zh_cn>
  // <zh_tw>粗外框（橫線）</zh_tw>
  for (let i = 1; i < rowCount; ++i) {
    const Y = sizeLength * i;
    svgHtml += `<line x1='0mm' x2='${widthMM}mm' y1='${Y}mm' y2='${Y}mm' style='${svgCellOuterBorderStyle}' />\n`;
  }
  svgHtml += '\n';

  // <en_us>Thin inner frame (vertical line)</en_us>
  // <zh_cn>细内框（竖线）</zh_cn>
  // <zh_tw>細內框（豎線）</zh_tw>
  for (let i = 0; i < colCount; ++i) {
    const X = sizeLength * (i + 0.5);
    svgHtml += `<line x1='${X}mm' x2='${X}mm' y1='0mm' y2='${heightMM}mm' style='${svgCellInnerBorderStyle}' />\n`;
  }
  svgHtml += '\n';

  // <en_us>Thick outer frame (horizontal line)</en_us>
  // <zh_cn>粗外框（横线）</zh_cn>
  // <zh_tw>粗外框（橫線）</zh_tw>
  for (let i = 0; i < rowCount; ++i) {
    const Y = sizeLength * (i + 0.5);
    svgHtml += `<line x1='0mm' x2='${widthMM}mm' y1='${Y}mm' y2='${Y}mm' style='${svgCellInnerBorderStyle}' />\n`;
  }
  svgHtml += '\n';

  svgHtml += '</svg>';

  return {
    svgHtml,
    widthMM,
    heightMM,
  };
}

/**
 * <en_us>Get the month or day segment of the date html</en_us>
 * <zh_cn>获取日期的月段或日段html</zh_cn>
 * <zh_tw>獲取日期的月段或日段html</zh_tw>
 *
 * @param {string} monthOrDay <en_us>Month period or day period</en_us><zh_cn>月段或日段</zh_cn><zh_tw>月段或日段</zh_tw>
 * @return {string} <en_us>The result after removing the leading 0 (if there is one) and adding the necessary spaces (full half-width)</en_us><zh_cn>去掉前导0（如果有）并增加必要的空格（全半角）后的结果</zh_cn><zh_tw>去掉前導0（如果有）並增加必要的空格（全半角）後的結果</zh_tw>
 */
function getMonthOrDayHtml(monthOrDay: string): string {
  return `${monthOrDay.startsWith('0') ? '　' : '&nbsp;'}${monthOrDay.startsWith('0') ? monthOrDay.substring(1, 2) : monthOrDay}&nbsp;`;
}

/**
 * <en_us>Get date segment html</en_us>
 * <zh_cn>获取日期段html</zh_cn>
 * <zh_tw>獲取日期段html</zh_tw>
 *
 * @param {DateKind} kind <en_us>Date Type</en_us><zh_cn>日期类型</zh_cn><zh_tw>日期類型</zh_tw>
 * @param {string} date <en_us>Date</en_us><zh_cn>日期</zh_cn><zh_tw>日期</zh_tw>
 * @return {string} <en_us>Date section html</en_us><zh_cn>日期段html</zh_cn><zh_tw>日期段html</zh_tw>
 */
function getDateHtml(kind: DateKind, date: string): string {
  if (kind === DateKind.Empty) {
    return `<span class="underline">${fourFullWidthSpaces}</span>年<span class="underline">${twoFullWidthSpaces}</span>月<span class="underline">${twoFullWidthSpaces}</span>日`;
  }
  const [year, month, day] = date.split('-');
  const isYearOnly = kind === DateKind.Year;
  const isYearMonthDay = kind === DateKind.YearMonthDay;
  const fixedMonth = isYearOnly ? twoFullWidthSpaces : getMonthOrDayHtml(month);
  const fixedDay = isYearOnly ? twoFullWidthSpaces : getMonthOrDayHtml(day);
  return isYearMonthDay ? `${year}&nbsp;年${fixedMonth}月${fixedDay}日` : `${year}&nbsp;年<span class="underline">${fixedMonth}</span>月<span class="underline">${fixedDay}</span>日`;
}

/**
 * <en_us>Horizontal A4, whole page exercise paper</en_us>
 * <zh_cn>横向A4，整页练习纸</zh_cn>
 * <zh_tw>橫向A4，整頁練習紙</zh_tw>
 *
 * @return {
 *  {
 *   <en_us>Style sheet of work report page</en_us><zh_cn>作品报表页的样式表</zh_cn><zh_tw>作品報表頁的樣式表</zh_tw>
 *   css: string;
 *   <en_us>Project report page html code</en_us><zh_cn>作品报表页html代码</zh_cn><zh_tw>作品報表頁html代碼</zh_tw>
 *   html: string;
 *  }
 * } <en_us>Style sheet and html code of the work report page</en_us><zh_cn>作品报表页的样式表与html代码</zh_cn><zh_tw>作品報表頁的樣式表與html代碼</zh_tw>
 */
function getCssAndHtmlByConfig_A4_landscape_02(): { css: string; html: string } {
  const {
    'font-color': fontColor,
    'outer-border-color': outerBorderColor,
    'inner-border-color': innerBorderColor,
    'size-length': sizeLength,
    'row-count': rowCount,
    'col-count': colCount,
  } = config.idToValueMap;

  const leftPageCells = config.idToValueMap['left-page-cells'];
  let leftCellsHtml = '';
  for (let rowIndex = 0; rowIndex < rowCount; ++rowIndex) {
    for (let colIndex = 0; colIndex < colCount; ++colIndex) {
      const leftCellId = `left-page-cell-r${rowIndex + 1}c${colIndex + 1}`;
      const leftCellArray = leftPageCells.filter((o: { id: string; image: string }) => o.id === leftCellId && !!o.image.length);
      leftCellsHtml += `<i id="${leftCellId}" class="pic">${leftCellArray.length ? `<img src="${leftCellArray[0].image}" />` : ''}</i>`;
    }
  }

  const { svgHtml, widthMM, heightMM } = getSvgAndOtherInfo(
    sizeLength.includes('cm') ? parseFloat(sizeLength.replace('cm', '')) * 10 : parseFloat(sizeLength.replace('mm', '')),
    rowCount,
    colCount,
    outerBorderColor,
    innerBorderColor,
    fontColor
  );

  const wholePageWidth = Math.max(105 * 2, widthMM);
  const pageMaginTop = 3;
  const pageHeight = 210 - pageMaginTop * 2;
  const pageMarginLeft = (297 - wholePageWidth) / 2;
  const pageWidth = 297 - pageMarginLeft * 2;
  const svgTop = (pageHeight - heightMM) / 2;
  const css = `
* { margin:0;border:0;padding:0; }
* { box-sizing:border-box; }

body {width:297mm;overflow-x:hidden;overflow-y:auto;page-break-inside:avoid;}
div.page {width:${pageWidth}mm;height:${pageHeight}mm;margin-left:${pageMarginLeft}mm;margin-top:${pageMaginTop}mm;overflow:hidden; }

/* landscape 横向 portrait 纵向*/ 
@media print { @page { size: A4 landscape; } }
div.page:not(div.page:last-child){page-break-after:always;}
div.page{font-family:"Kaiti", "Times New Roman";color:${fontColor};display:block;}
div.page{display:inline-flex;justify-content:space-between;align-items:flex-start;}

.whole{width:${wholePageWidth}mm;position:relative;display:flex;flex-direction:column;justify-content:flex-start;align-items: center;}
.texts,.whole>svg{display:block;width:${widthMM}mm;height:${heightMM}mm;position:absolute;top:${svgTop}mm;}

.texts{z-index:1;display:flex;flex-direction:row;flex-wrap:wrap;}

.pic{width:${sizeLength};height:${sizeLength};display:inline-block;}
.pic img{width:${sizeLength};height:${sizeLength};object-fit:contain;}
`;

  const html = `<div class="page">
      <div class="whole">
          <div class="texts">${leftCellsHtml}</div>
          ${svgHtml}
      </div>
  </div>`;
  // Note: There cannot be blank lines at the beginning and end of html! 注意：html开始和结束位置都不能留空白行！

  return { css, html };
}

/**
 * <en_us>Horizontal A4, left and right 13×18</en_us>
 * <zh_cn>横向A4，左右13×18</zh_cn>
 * <zh_tw>橫向A4，左右13×18</zh_tw>
 *
 * @return {
 *  {
 *   <en_us>Style sheet of work report page</en_us><zh_cn>作品报表页的样式表</zh_cn><zh_tw>作品報表頁的樣式表</zh_tw>
 *   css: string;
 *   <en_us>Project report page html code</en_us><zh_cn>作品报表页html代码</zh_cn><zh_tw>作品報表頁html代碼</zh_tw>
 *   html: string;
 *  }
 * } <en_us>Style sheet and html code of the work report page</en_us><zh_cn>作品报表页的样式表与html代码</zh_cn><zh_tw>作品報表頁的樣式表與html代碼</zh_tw>
 */
function getCssAndHtmlByConfig_A4_landscape_03(): { css: string; html: string } {
  const {
    'font-color': fontColor,
    'outer-border-color': outerBorderColor,
    'inner-border-color': innerBorderColor,
    'size-length': sizeLength,
    'row-count': rowCount,
    'col-count': colCount,
  } = config.idToValueMap;

  const leftPageCells = config.idToValueMap['left-page-cells'];
  const rightPageCells = config.idToValueMap['right-page-cells'];

  let leftCellsHtml = '';
  let rightCellsHtml = '';
  for (let rowIndex = 0; rowIndex < rowCount; ++rowIndex) {
    for (let colIndex = 0; colIndex < colCount; ++colIndex) {
      const leftCellId = `left-page-cell-r${rowIndex + 1}c${colIndex + 1}`;
      const leftCellArray = leftPageCells.filter((o: { id: string; image: string }) => o.id === leftCellId && !!o.image.length);
      // leftCellsHtml += `<i id="${leftCellId}" class="pic"${leftCellArray.length ? `style="background-image:url(${leftCellArray[0].image});"` : ''}></i>`;
      leftCellsHtml += `<i id="${leftCellId}" class="pic">${leftCellArray.length ? `<img src="${leftCellArray[0].image}" />` : ''}</i>`;

      const rightCellId = `right-page-cell-r${rowIndex + 1}c${colIndex + 1}`;
      const rightCellArray = rightPageCells.filter((o: { id: string; image: string }) => o.id === rightCellId && !!o.image.length);
      // rightCellsHtml += `<i id="${rightCellId}" class="pic"${rightCellArray.length ? `style="background-image:url(${rightCellArray[0].image});"` : ''}></i>`;
      rightCellsHtml += `<i id="${rightCellId}" class="pic">${rightCellArray.length ? `<img src="${rightCellArray[0].image}" />` : ''}</i>`;
    }
  }

  const { svgHtml, widthMM, heightMM } = getSvgAndOtherInfo(
    sizeLength.includes('cm') ? parseFloat(sizeLength.replace('cm', '')) * 10 : parseFloat(sizeLength.replace('mm', '')),
    rowCount,
    colCount,
    outerBorderColor,
    innerBorderColor,
    fontColor
  );

  const halfPageWidth = Math.max(105, widthMM);
  const pageMaginTop = 3;
  const pageHeight = 210 - pageMaginTop * 2;
  const pageMarginLeft = (297 - halfPageWidth * 2) / 4;
  const pageWidth = 297 - pageMarginLeft * 2;
  const svgTop = (pageHeight - heightMM) / 2;
  const css = `
* { margin:0;border:0;padding:0; }
* { box-sizing:border-box; }

body {width:297mm;overflow-x:hidden;overflow-y:auto;page-break-inside:avoid;}
div.page {width:${pageWidth}mm;height:${pageHeight}mm;margin-left:${pageMarginLeft}mm;margin-top:${pageMaginTop}mm;overflow:hidden; }

/* landscape 横向 portrait 纵向*/ 
@media print { @page { size: A4 landscape; } }
div.page:not(div.page:last-child){page-break-after:always;}
div.page{font-family:"Kaiti", "Times New Roman";color:${fontColor};display:block;}
div.page{display:inline-flex;justify-content:space-between;align-items:flex-start;}

.half{width:${halfPageWidth}mm;position:relative;display:flex;flex-direction:column;justify-content:flex-start;align-items: center;}
.texts,.half>svg{display:block;width:${widthMM}mm;height:${heightMM}mm;position:absolute;top:${svgTop}mm;}

.texts{z-index:1;display:flex;flex-direction:row;flex-wrap:wrap;}

.pic{width:${sizeLength};height:${sizeLength};display:inline-block;}
.pic img{width:${sizeLength};height:${sizeLength};object-fit:contain;}
`;

  const html = `<div class="page">
        <div class="half">
            <div id="leftWrap" class="texts">${leftCellsHtml}</div>
            ${svgHtml}
        </div>
        <div class="half">
            <div id="rightWrap" class="texts">${rightCellsHtml}</div>
            ${svgHtml}
        </div>
    </div>`;
  // Note: There cannot be blank lines at the beginning and end of html! 注意：html开始和结束位置都不能留空白行！

  return { css, html };
}

/**
 * <en_us>Horizontal A4, with titles on the left and right</en_us>
 * <zh_cn>横向A4，左右带标题</zh_cn>
 * <zh_tw>橫向A4，左右帶標題</zh_tw>
 *
 * @return {
 *  {
 *   <en_us>Style sheet of work report page</en_us><zh_cn>作品报表页的样式表</zh_cn><zh_tw>作品報表頁的樣式表</zh_tw>
 *   css: string;
 *   <en_us>Project report page html code</en_us><zh_cn>作品报表页html代码</zh_cn><zh_tw>作品報表頁html代碼</zh_tw>
 *   html: string;
 *  }
 * } <en_us>Style sheet and html code of the work report page</en_us><zh_cn>作品报表页的样式表与html代码</zh_cn><zh_tw>作品報表頁的樣式表與html代碼</zh_tw>
 */
function getCssAndHtmlByConfig_A4_landscape_04(): { css: string; html: string } {
  const {
    'left-page-subject': leftPageSubject,
    'left-page-name': leftPageName,
    'left-page-seat-number': leftPageSeatNumber,
    'left-page-date': leftPageDate,
    // 'left-page-cell': leftPageCell,
    'right-page-subject': rightPageSubject,
    'right-page-name': rightPageName,
    'right-page-seat-number': rightPageSeatNumber,
    'right-page-date': rightPageDate,
    // 'right-page-cell': rightPageCell,
  } = config.idToDataMap;

  const {
    'font-color': fontColor,
    'outer-border-color': outerBorderColor,
    'inner-border-color': innerBorderColor,
    'size-length': sizeLength,
    'row-count': rowCount,
    'col-count': colCount,
  } = config.idToValueMap;

  const leftPageCells = config.idToValueMap['left-page-cells'];
  const rightPageCells = config.idToValueMap['right-page-cells'];

  let leftCellsHtml = '';
  let rightCellsHtml = '';

  for (let rowIndex = 0; rowIndex < rowCount; ++rowIndex) {
    for (let colIndex = 0; colIndex < colCount; ++colIndex) {
      const leftCellId = `left-page-cell-r${rowIndex + 1}c${colIndex + 1}`;
      const leftCellArray = leftPageCells.filter((o: { id: string; image: string }) => o.id === leftCellId && !!o.image.length);
      leftCellsHtml += `<i id="${leftCellId}" class="pic">${leftCellArray.length ? `<img src="${leftCellArray[0].image}" />` : ''}</i>`;

      const rightCellId = `right-page-cell-r${rowIndex + 1}c${colIndex + 1}`;
      const rightCellArray = rightPageCells.filter((o: { id: string; image: string }) => o.id === rightCellId && !!o.image.length);
      rightCellsHtml += `<i id="${rightCellId}" class="pic">${rightCellArray.length ? `<img src="${rightCellArray[0].image}" />` : ''}</i>`;
    }
  }

  const { svgHtml, widthMM, heightMM } = getSvgAndOtherInfo(
    sizeLength.includes('cm') ? parseFloat(sizeLength.replace('cm', '')) * 10 : parseFloat(sizeLength.replace('mm', '')),
    rowCount,
    colCount,
    outerBorderColor,
    innerBorderColor,
    fontColor
  );

  const leftPageSubjectHtml = `<div id="left-page-subject" class="subject"${leftPageSubject.isShow ? '' : ' style="display:none;"'}>${leftPageSubject.text}</div>`;
  const rightPageSubjectHtml = `<div id="right-page-subject" class="subject"${rightPageSubject.isShow ? '' : ' style="display:none;"'}>${rightPageSubject.text}</div>`;

  const leftPageDateHtml = getDateHtml(leftPageDate.kind as DateKind, leftPageDate.date);
  const rightPageDateHtml = getDateHtml(rightPageDate.kind as DateKind, rightPageDate.date);
  const halfPageWidth = Math.max(105, widthMM);
  const pageMaginTop = 3;
  const pageHeight = 210 - pageMaginTop * 2;
  const pageMarginLeft = (297 - halfPageWidth * 2) / 4;
  const pageWidth = 297 - pageMarginLeft * 2;
  const svgTop = (pageHeight - heightMM - 8 * 2 - 2 - (rowCount <= 11 ? 5 : 2) * 2) / 2 + 8 * 2 + 2 + (rowCount <= 11 ? 5 : 2);
  const css = `
* { margin:0;border:0;padding:0; }
* { box-sizing:border-box; }

body {width:297mm;overflow-x:hidden;overflow-y:auto;page-break-inside:avoid;}
div.page {width:${pageWidth}mm;height:${pageHeight}mm;margin-left:${pageMarginLeft}mm;margin-top:${pageMaginTop}mm;overflow:hidden; }

/* landscape 横向 portrait 纵向*/ 
@media print { @page { size: A4 landscape; } }
div.page:not(div.page:last-child){page-break-after:always;}

div.page{font-family:"Kaiti", "Times New Roman";color:${fontColor};display:block;}
.half,.subject,p.page-name-row{width:${halfPageWidth}mm;}
.texts,.half>svg{display:block;width:${widthMM}mm;}
div.page{display:inline-flex;justify-content:space-between;align-items:flex-start;}
.half{position:relative;}

.subject{text-align:center;font-size:8mm;height:8mm;line-height:8mm;margin-top:${rowCount <= 11 ? 5 : 2}mm;}

p.page-name-row{display:flex;justify-content:space-between;align-items:center;font-weight:400;font-size:4mm;height:8mm;line-height:8mm;margin-top:2mm;}
right{text-align:right;}

.texts,.half>svg{position:absolute;top:${svgTop}mm;height:${heightMM}mm;}
.texts{z-index:1;display:flex;flex-direction:row;flex-wrap:wrap;}

.pic{width:${sizeLength};height:${sizeLength};display:inline-block;}
.pic img{width:${sizeLength};height:${sizeLength};object-fit:contain;}

.half{display:flex;flex-direction:column;justify-content:flex-start;align-items: center;}
.underline{text-decoration-line: underline;}
`;
  const nameHtml = '姓名 ______________　';
  const seatNumberHtml = '座号 ______';

  const leftPageNameRowHtml = `<p class="page-name-row">
<span id="left-page-name"${leftPageName.isShow ? '' : ' style="display:none;"'}>${nameHtml}</span>
<span id="left-page-seat-number"${leftPageSeatNumber.isShow ? '' : ' style="display:none;"'}>${seatNumberHtml}</span>
<span id="left-page-date"${leftPageDate.isShow ? '' : ' style="display:none;"'}>${leftPageDateHtml}</span></p>`;

  const rightPageNameRowHtml = `<p class="page-name-row">
<span id="right-page-name"${rightPageName.isShow ? '' : ' style="display:none;"'}>${nameHtml}</span>
<span id="right-page-seat-number"${rightPageSeatNumber.isShow ? '' : ' style="display:none;"'}>${seatNumberHtml}</span>
<span id="right-page-date"${rightPageDate.isShow ? '' : ' style="display:none;"'}>${rightPageDateHtml}</span></p>`;

  const html = `<div class="page">
        <div class="half">
            ${leftPageSubjectHtml}
            ${leftPageNameRowHtml}
            <div id="leftWrap" class="texts">${leftCellsHtml}</div>
            ${svgHtml}
        </div>
        <div class="half">
            ${rightPageSubjectHtml}
            ${rightPageNameRowHtml}
            <div id="rightWrap" class="texts">${rightCellsHtml}</div>
            ${svgHtml}
        </div>
    </div>`;
  // Note: There cannot be blank lines at the beginning and end of html! 注意：html开始和结束位置都不能留空白行！

  return { css, html };
}

/**
 * <en_us>Get the corresponding style sheet and html through the configuration object</en_us>
 * <zh_cn>通过配置对象获取相应的样式表及html</zh_cn>
 * <zh_tw>通過配置對象獲取相應的樣式表及html</zh_tw>
 *
 * @return {
 *  {
 *   <en_us>Style sheet of work report page</en_us><zh_cn>作品报表页的样式表</zh_cn><zh_tw>作品報表頁的樣式表</zh_tw>
 *   css: string;
 *   <en_us>Project report page html code</en_us><zh_cn>作品报表页html代码</zh_cn><zh_tw>作品報表頁html代碼</zh_tw>
 *   html: string;
 *  }
 * } <en_us>Style sheet and html code of the work report page</en_us><zh_cn>作品报表页的样式表与html代码</zh_cn><zh_tw>作品報表頁的樣式表與html代碼</zh_tw>
 */
function getCssAndHtmlByConfig(): { css: string; html: string } {
  switch (config.artworkKind) {
    case ArtworkKind.A4_landscape_01:
      return { css: '', html: '' };
    case ArtworkKind.A4_landscape_02:
      return getCssAndHtmlByConfig_A4_landscape_02();
    case ArtworkKind.A4_landscape_03:
      return getCssAndHtmlByConfig_A4_landscape_03();
    default:
    case ArtworkKind.A4_landscape_04:
      return getCssAndHtmlByConfig_A4_landscape_04();
    case ArtworkKind.A4_portrait_01:
      return { css: '', html: '' };
  }
}

/**
 * <en_us>Set configuration object</en_us>
 * <zh_cn>设置配置对象</zh_cn>
 * <zh_tw>設置配置對象</zh_tw>
 *
 * @param {Config} newConfig <en_us>New Configuration Object</en_us><zh_cn>新的配置对象</zh_cn><zh_tw>新的配置對象</zh_tw>
 */
function setConfig(newConfig: Config): void {
  initConfigByArtworkKind(newConfig.artworkKind, newConfig);

  onTopConfigUpdated();
}

/**
 * <en_us>Create a report for printing</en_us>
 * <zh_cn>生成报表以便打印</zh_cn>
 * <zh_tw>生成報表以便打印</zh_tw>
 */
function build() {
  // <en_us>First calculate the configuration object, then take out the corresponding title, css and html attributes, pass it to the sub-iframe window through the message mechanism, and set its page title (corresponding to the report file name), dynamic style sheet and body html</en_us>
  // <zh_cn>先计算配置对象，再取出相应的title、css与html三属性，通过消息机制传给子iframe窗口，分别设置其页面标题（对应于报表文件名）、动态样式表和body的html</zh_cn>
  // <zh_tw>先計算配置對象，再取出相應的title、css與html三屬性，通過消息機制傳給子iframe窗口，分別設置其頁面標題（對應於報表文件名）、動態樣式表和body的html</zh_tw>
  computeConfig();

  const { title, css, html } = config;
  messageBridge.Message = { command: OuterPageCommand.Build, message: JSON.stringify({ title, css, html }) };
}

/**
 * <en_us>Delayed report generation</en_us>
 * <zh_cn>延迟生成报表</zh_cn>
 * <zh_tw>延遲生成報表</zh_tw>
 */
function buildDelay() {
  setTimeout(() => {
    build();
  }, 1000);
}

// <en_us>Binding event: Update configuration object through editing area</en_us>
// <zh_cn>绑定事件：通过编辑区更新配置对象</zh_cn>
// <zh_tw>綁定事件：通過編輯區更新配置對象</zh_tw>
onConfigUpdatedFromEditAreaEventArray.push((id: string, data: object) => {
  const {
    isShow, // boolean
    text, // string
    date, // Date
    kind, // string
  } = data as PageAny;

  if ('isShow' in data) {
    switch (id) {
      case EditItemValues.LeftPageSubject:
      case EditItemValues.RightPageSubject:

      case EditItemValues.LeftPageName:
      case EditItemValues.RightPageName:

      case EditItemValues.LeftPageSeatNumber:
      case EditItemValues.RightPageSeatNumber:

      case EditItemValues.LeftPageDate:
      case EditItemValues.RightPageDate:
        const isShowElement = document.getElementById(id.concat('-is-show')) as HTMLInputElement;
        isShowElement.checked = isShow;
        break;
      case EditItemValues.LeftPageCell:
      case EditItemValues.RightPageCell:
      default:
        break;
    }
  }

  if ('text' in data) {
    switch (id) {
      case EditItemValues.LeftPageSubject:
      case EditItemValues.RightPageSubject:
        const textElement = document.getElementById(id) as HTMLInputElement;
        textElement.value = text;
        break;
      case EditItemValues.LeftPageCell:
      case EditItemValues.RightPageCell:
      default:
        break;
    }
  }

  if ('date' in data) {
    switch (id) {
      case EditItemValues.LeftPageDate:
      case EditItemValues.RightPageDate:
        const dateElement = document.getElementById(id) as HTMLInputElement;
        dateElement.value = date;
        break;
      case EditItemValues.LeftPageCell:
      case EditItemValues.RightPageCell:
      default:
        break;
    }
  }
  if ('kind' in data) {
    switch (id) {
      case EditItemValues.LeftPageDate:
      case EditItemValues.RightPageDate:
        const dateKindElement = document.getElementById(id.concat('-kind')) as HTMLInputElement;
        dateKindElement.value = kind;
        break;
      case EditItemValues.LeftPageCell:
      case EditItemValues.RightPageCell:
      default:
        break;
    }
  }
});

/**
 * <en_us>Binding Event: Delayed report generation (append to the related event array)</en_us>
 * <zh_cn>绑定事件：延时生成报表（追加到相关的事件数组中）</zh_cn>
 * <zh_tw>綁定事件：延時生成報表（追加到相關的事件數組中）</zh_tw>
 *
 * @export
 */
export function bindBuildDelay() {
  onConfigUpdatedFromConfigAreaEventArray.push(buildDelay);
  onConfigUpdatedFromEditAreaEventArray.push(buildDelay);

  onTopConfigUpdatedEventArray.push(buildDelay);
  onPageCellsUpdatedEventArray.push(buildDelay);
}
