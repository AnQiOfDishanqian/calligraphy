/*
 * edit-area.ts
 * style: Class
 *
 * Created on Sep 23, 2025 14:32:22
 * Copyright (c) 2025 AnQi of Dishanqian
 *
 * <en_us>Purpose: Editing area</en_us>
 * <zh_cn>用途：编辑区</zh_cn>
 * <zh_tw>用途：編輯區</zh_tw>
 */

import { bindUploadImageElement } from './imageHelper';

import { messageBridge, parseEditMessageEventArray } from './calligraphyOuterMessage';

import {
  config,
  ConfigUpdateSource,
  dateKindSelectElementHtml,
  Default,
  EditItemValues,
  onConfigUpdatedFromConfigAreaEventArray,
  onPageCellsUpdated,
  onTopConfigUpdatedEventArray,
  updateConfigPartiallyById,
} from './config';

/** @type {HTMLSelectElement} <en_us>Editing area, drop-down list of control types being edited</en_us><zh_cn>编辑区，正编辑的控件类型下拉列表</zh_cn><zh_tw>編輯區，正編輯的控件類型下拉列表</zh_tw>*/
const editItem = document.getElementById('edit-item') as HTMLSelectElement;

/** @type {HTMLDivElement} <en_us>Editor section editing line, whether the title, name, seat number, and date are displayed </en_us>
 * <zh_cn>编辑区编辑行，标题、姓名、座号、日期是否显示行</zh_cn>
 * <zh_tw>編輯區編輯行，標題、姓名、座號、日期是否顯示行</zh_tw>*/
const editItemIsShowRow = document.getElementById('edit-item-is-show-row') as HTMLDivElement;
/** @type {HTMLDivElement} <en_us>Edit area edit line, text input line</en_us><zh_cn>编辑区编辑行，文本输入行</zh_cn><zh_tw>編輯區編輯行，文本輸入行</zh_tw>*/
const editItemTextRow = document.getElementById('edit-item-text-row') as HTMLDivElement;
/** @type {HTMLDivElement} <en_us>Edit area edit line, title preset item button line 1</en_us><zh_cn>编辑区编辑行，标题预置项按钮行1</zh_cn><zh_tw>編輯區編輯行，標題預置項按鈕行1</zh_tw>*/
const editItemTextSetButtonRow1 = document.getElementById('edit-item-text-set-button-row1') as HTMLDivElement;
/** @type {HTMLDivElement} <en_us>Edit area edit line, title preset item button line 2</en_us><zh_cn>编辑区编辑行，标题预置项按钮行2</zh_cn><zh_tw>編輯區編輯行，標題預置項按鈕行2</zh_tw>*/
const editItemTextSetButtonRow2 = document.getElementById('edit-item-text-set-button-row2') as HTMLDivElement;
/** @type {HTMLDivElement} <en_us>Edit area edit line, type selection line</en_us><zh_cn>编辑区编辑行，类型选择行</zh_cn><zh_tw>編輯區編輯行，類型選擇行</zh_tw>*/
const editItemDateKindRow = document.getElementById('edit-item-date-kind-row') as HTMLDivElement;
/** @type {HTMLDivElement} <en_us>Editor field editing line, date selection line</en_us><zh_cn>编辑区编辑行，日期选择行</zh_cn><zh_tw>編輯區編輯行，日期選擇行</zh_tw>*/
const editItemDateRow = document.getElementById('edit-item-date-row') as HTMLDivElement;
/** @type {HTMLDivElement} <en_us>Editor area editing line, grid line number line</en_us><zh_cn>编辑区编辑行，格子行号列号行</zh_cn><zh_tw>編輯區編輯行，格子行號列號行</zh_tw>*/
const editItemCellRow = document.getElementById('edit-item-cell-row') as HTMLDivElement;
/** @type {HTMLDivElement} <en_us>Edit area edit line, select upload line for picture</en_us><zh_cn>编辑区编辑行，图片选择上传行</zh_cn><zh_tw>編輯區編輯行，圖片選擇上傳行</zh_tw>*/
const editItemImageFileRow = document.getElementById('edit-item-image-file-row') as HTMLDivElement;
/** @type {HTMLDivElement} <en_us>Editor area editing line, picture preview line</en_us><zh_cn>编辑区编辑行，图片预览行</zh_cn><zh_tw>編輯區編輯行，圖片預覽行</zh_tw>*/
const editItemImageRow = document.getElementById('edit-item-image-row') as HTMLDivElement;
/** @type {HTMLDivElement} <en_us>Edit area editing line, picture-related button line</en_us><zh_cn>编辑区编辑行，图片相关按钮行</zh_cn><zh_tw>編輯區編輯行，圖片相關按鈕行</zh_tw>*/
const editItemImageButtonRow = document.getElementById('edit-item-image-button-row') as HTMLDivElement;

/** @type {HTMLSelectElement} <en_us>Editing area, drop-down list of grid line numbers being edited</en_us>
 * <zh_cn>编辑区，正编辑的格子行号下拉列表</zh_cn>
 * <zh_tw>編輯區，正編輯的格子行號下拉列表</zh_tw>*/
const editItemRowIndex = document.getElementById('edit-item-row-index') as HTMLSelectElement;
/** @type {HTMLSelectElement} <en_us>Editing area, the grid column number drop-down list that is being edited</en_us>
 * <zh_cn>编辑区，正编辑的格子列号下拉列表</zh_cn><zh_tw>編輯區，正編輯的格子列號下拉列表</zh_tw>*/
const editItemColIndex = document.getElementById('edit-item-col-index') as HTMLSelectElement;

/** @type {HTMLInputElement} <en_us>Editing area, picture upload control (type=file)</en_us><zh_cn>编辑区，图片上传控件（type=file）</zh_cn><zh_tw>編輯區，圖片上傳控件（type=file）</zh_tw>*/
const editItemImageFile = document.getElementById('edit-item-image-file') as HTMLInputElement;
/** @type {HTMLButtonElement} <en_us>Editor area, picture copy button</en_us><zh_cn>编辑区，图片拷贝按钮</zh_cn><zh_tw>編輯區，圖片拷貝按鈕</zh_tw>*/
const editItemImageCopyButton = document.getElementById('edit-item-image-copy-button') as HTMLButtonElement;
/** @type {HTMLButtonElement} <en_us>Editor area, picture paste button</en_us><zh_cn>编辑区，图片粘贴按钮</zh_cn><zh_tw>編輯區，圖片粘貼按鈕</zh_tw>*/
const editItemImagePasteButton = document.getElementById('edit-item-image-paste-button') as HTMLButtonElement;
/** @type {HTMLButtonElement} <en_us>Editor area, picture clear button</en_us><zh_cn>编辑区，图片清除按钮</zh_cn><zh_tw>編輯區，圖片清除按鈕</zh_tw>*/
const editItemImageClearButton = document.getElementById('edit-item-image-clear-button') as HTMLButtonElement;

/** @type {HTMLInputElement} <en_us>Edit area, whether to display the control (type=checkbox)</en_us><zh_cn>编辑区，是否显示控件（type=checkbox）</zh_cn><zh_tw>編輯區，是否顯示控件（type=checkbox）</zh_tw>*/
const editItemIsShow = document.getElementById('edit-item-is-show') as HTMLInputElement;
/** @type {HTMLInputElement} <en_us>Editor area, text input control</en_us><zh_cn>编辑区，文本输入控件</zh_cn><zh_tw>編輯區，文本輸入控件</zh_tw>*/
const editItemText = document.getElementById('edit-item-text') as HTMLInputElement;

/** @type {HTMLSelectElement} <en_us>Editor area, date type selection control (type=date)</en_us><zh_cn>编辑区，日期类型选择控件（type=date）</zh_cn><zh_tw>編輯區，日期類型選擇控件（type=date）</zh_tw>*/
const editItemDateKind = document.getElementById('edit-item-date-kind') as HTMLSelectElement;
/** @type {HTMLInputElement} <en_us>Editor area, date selection control (type=date)</en_us><zh_cn>编辑区，日期选择控件（type=date）</zh_cn><zh_tw>編輯區，日期選擇控件（type=date）</zh_tw>*/
const editItemDate = document.getElementById('edit-item-date') as HTMLInputElement;

/** @type {HTMLImageElement} <en_us>Editor area, Simplified Chinese</en_us><zh_cn>编辑区，简体中文</zh_cn><zh_tw>編輯區，簡體中文</zh_tw>*/
const editItemImage = document.getElementById('edit-item-image') as HTMLImageElement;

/**
 * <en_us>Use the message bridge to edit the object id, partially update the configuration (idToDataMap)</en_us>
 * <zh_cn>通过消息桥之正编辑对象id，部分更新配置（idToDataMap）</zh_cn>
 * <zh_tw>通過消息橋之正編輯對象id，部分更新配置（idToDataMap）</zh_tw>
 *
 * @param {object} partialData <en_us>Some data of the idToDataMap object to be updated</en_us><zh_cn>要更新的idToDataMap对象的部分数据</zh_cn><zh_tw>要更新的idToDataMap對象的部分數據</zh_tw>
 */
function updateConfigPartiallyByMessageBridgeId(partialData: object) {
  if (messageBridge.Id.length) {
    updateConfigPartiallyById(messageBridge.Id, partialData, ConfigUpdateSource.EditArea);

    // <en_us>Later I found that each time the configuration update is updated, the subpage related content can be regenerated, and there is no need to send messages for certain attribute updates alone</en_us>
    // <zh_cn>后来发现直接在每次配置更新时，重新生成子页面相关内容即可，不必单独为某些属性更新而发送消息</zh_cn>
    // <zh_tw>後來發現直接在每次配置更新時，重新生成子頁面相關內容即可，不必單獨為某些屬性更新而發送消息</zh_tw>
    // messageBridge.Message = {
    //   command: OuterPageCommand.ChangeElement,
    //   message: JSON.stringify({
    //     id: messageBridge.Id,
    //     data: partialData,
    //   }),
    // };
  }
}
/**
 * <en_us>Update the corresponding configuration items for the picture src of the grid being edited</en_us>
 * <zh_cn>更新正在编辑的格子的图片src对应配置项</zh_cn>
 * <zh_tw>更新正在編輯的格子的圖片src對應配置項</zh_tw>
 *
 * @param {string} src <en_us>The picture src of the grid being edited (base64 string)</en_us><zh_cn>正在编辑的格子的图片src（base64字符串）</zh_cn><zh_tw>正在編輯的格子的圖片src（base64字符串）</zh_tw>
 */
function updateCellImageSrc(src: string) {
  const id = messageBridge.Id;
  if (id.length) {
    config.idToValueMap[id.startsWith('left') ? 'left-page-cells' : 'right-page-cells'].filter((o: { id: string }) => o.id === id)[0].image = src;

    onPageCellsUpdated();
  }
}

// <en_us>Add to the "Update Configuration from Configuration Area" event handler array so that when updating configuration from Configuration Area, the content of the editing area can be modified in a timely manner</en_us>
// <zh_cn>追加到“从配置区更新配置”事件处理程序数组，以便从配置区更新配置时，能及时同步修改编辑区的内容</zh_cn>
// <zh_tw>追加到“從配置區更新配置”事件處理程序數組，以便從配置區更新配置時，能及時同步修改編輯區的內容</zh_tw>
onConfigUpdatedFromConfigAreaEventArray.push((id: string, _data: object) => {
  if (messageBridge.Id === id) {
    updateElementByIdAndConfig(id);
  }
});

/**
 * <en_us>Update the "id of the control being edited" in the message bridge and update the value of the "preview map src of the grid being updated" in the edit area</en_us>
 * <zh_cn>更新消息桥中“正在编辑的控件的id”，并更新编辑区“正在更新的格子的预览图src”值</zh_cn>
 * <zh_tw>更新消息橋中“正在編輯的控件的id”，並更新編輯區“正在更新的格子的預覽圖src”值</zh_tw>
 *
 */
function updateMessageBridgeIdAndEditItemImageSrc() {
  const id = messageBridge.Id.split('-').slice(0, 3).join('-').concat(`-r${editItemRowIndex.value}c${editItemColIndex.value}`);
  messageBridge.Id = id;

  editItemImage.src = config.idToValueMap[id.startsWith('left-') ? 'left-page-cells' : 'right-page-cells'].filter((o: { id: string }) => o.id === id)[0].image;
}

/**
 * @export
 * @class EditArea <en_us>Class: Editing Area</en_us><zh_cn>类：编辑区</zh_cn><zh_tw>類：編輯區</zh_tw>
 */
export class EditArea {
  /**
   * @private
   * @type {string} <en_us>Image data in base64 string format in the clipboard is used to copy and paste between different grids</en_us><zh_cn>剪贴板中base64字符串格式的图片数据，用于在不同格子间复制、粘贴</zh_cn><zh_tw>剪貼板中base64字符串格式的圖片數據，用於在不同格子間複製、粘貼</zh_tw>
   * @memberof EditArea
   */
  private clipboardImage: string = '';

  /**
   * <en_us>Constructor: Create an editing area instance</en_us>
   * <zh_cn>构造函数：创建一个编辑区实例</zh_cn>
   * <zh_tw>構造函數：創建一個編輯區實例</zh_tw>
   *
   * @memberof EditArea
   */
  constructor() {
    // editItemIsShow, editItemText, editItemDateKind, editItemDate, editItemImage
    editItem.addEventListener('change', () => {
      this.handleEditItemChanged();
    });
    parseEditMessageEventArray.push(this.changeEditItemId);

    // isShow, // boolean
    // text, // string
    // date, // Date
    // kind, // string
    // row, // number
    // col, // number
    // image, // string
    editItemIsShow.addEventListener('change', (e: Event) => {
      updateConfigPartiallyByMessageBridgeId({ isShow: (e.target as unknown as { checked: boolean }).checked });
    });
    editItemText.addEventListener('change', (e: Event) => {
      updateConfigPartiallyByMessageBridgeId({ text: (e.target as unknown as { value: string }).value });
    });
    editItemDateKind.innerHTML = dateKindSelectElementHtml;
    editItemDateKind.addEventListener('change', (e: Event) => {
      updateConfigPartiallyByMessageBridgeId({ kind: (e.target as unknown as { value: string }).value });
    });
    editItemDate.addEventListener('change', (e: Event) => {
      updateConfigPartiallyByMessageBridgeId({ date: (e.target as unknown as { value: string }).value });
    });
    // editItemImage.addEventListener('change', (e: Event) => {
    //   updateConfigPartiallyByMessageBridgeId({ image: (e.target as unknown as { value: string }).value });
    // });

    /**
     * <en_us>Bind the button "Set Editing Area Title Text" button click event</en_us>
     * <zh_cn>绑定“设置编辑区标题文本”按钮click事件</zh_cn>
     * <zh_tw>綁定“設置編輯區標題文本”按鈕click事件</zh_tw>
     *
     * @param {string} className <en_us>The class name of the "Set Editing Area Title Text" button</en_us><zh_cn>“设置编辑区标题文本”按钮的类名</zh_cn><zh_tw>“設置編輯區標題文本”按鈕的類名</zh_tw>
     */
    function bindSetPageSubjectButtonEvents(className: string) {
      function event(e: Event) {
        const newText = (e.target as HTMLButtonElement).innerHTML;
        editItemText.value = newText;

        // switch (messageBridge.Id) {
        //   case EditItemValues.LeftPageSubject:
        //     leftPageSubject.value = newText;
        //     break;
        //   case EditItemValues.RightPageSubject:
        //     rightPageSubject.value = newText;
        //     break;
        //   default:
        //     break;
        // }
        updateConfigPartiallyByMessageBridgeId({ isShow: true, text: newText });
      }

      const leftPageSubjectSetButtonCollection = document.getElementsByClassName(className);
      const leftPageSubjectSetButtonCollectionLength = leftPageSubjectSetButtonCollection.length;
      for (let i = 0; i < leftPageSubjectSetButtonCollectionLength; ++i) {
        (leftPageSubjectSetButtonCollection.item(i) as HTMLButtonElement).addEventListener('click', event);
      }
    }
    bindSetPageSubjectButtonEvents('edit-item-text-set-button');

    editItemRowIndex.addEventListener('change', () => {
      updateMessageBridgeIdAndEditItemImageSrc();
    });
    editItemColIndex.addEventListener('change', () => {
      updateMessageBridgeIdAndEditItemImageSrc();
    });

    bindUploadImageElement(editItemImageFile, (base64) => {
      editItemImage.src = base64;
      // updateConfigPartiallyByMessageBridgeId({ image: base64 });
      updateCellImageSrc(base64);
    });
    editItemImageCopyButton.addEventListener('click', () => {
      if (messageBridge.Id.length) {
        this.clipboardImage = editItemImage.src;
      }
    });
    editItemImagePasteButton.addEventListener('click', () => {
      editItemImage.src = this.clipboardImage;
      // updateConfigPartiallyByMessageBridgeId({ image: this.clipboardImage });
      updateCellImageSrc(this.clipboardImage);
    });
    editItemImageClearButton.addEventListener('click', () => {
      editItemImage.src = '';
      // updateConfigPartiallyByMessageBridgeId({ image: '' });
      updateCellImageSrc('');
    });

    // this will be undefined
    // onTopConfigUpdatedEventArray.push(this.updateEditItemOptions);
    onTopConfigUpdatedEventArray.push(() => {
      this.updateEditItemOptions();
    });
  }

  /**
   * <en_us>Update the list of options for "All drop-down lists of items being edited in the editing area" (record control type, grid line number, grid column number)</en_us>
   * <zh_cn>更新“编辑区正在编辑的项所有下拉列表”（正编辑控件类型、格子行号、格子列号）选项清单</zh_cn>
   * <zh_tw>更新“編輯區正在編輯的項所有下拉列表”（正編輯控件類型、格子行號、格子列號）選項清單</zh_tw>
   *
   * @memberof EditArea
   */
  public updateEditItemOptions() {
    if (simplifySelectHtml(editItem.innerHTML) !== config.editItemHtml) {
      editItem.innerHTML = config.editItemHtml;

      setTimeout(() => {
        this.handleEditItemChanged();
      }, 0);
    }

    let editItemColIndexHtml = '';
    let colCount = config.idToValueMap['col-count'];
    for (let i = 1; i <= colCount; ++i) {
      editItemColIndexHtml += `<option value='${i}'>${i}</option>`;
    }
    if (simplifySelectHtml(editItemColIndex.innerHTML) !== editItemColIndexHtml) {
      editItemColIndex.innerHTML = editItemColIndexHtml;
    }

    let editItemRowIndexHtml = '';
    let rowCount = config.idToValueMap['row-count'];
    for (let i = 1; i <= rowCount; ++i) {
      editItemRowIndexHtml += `<option value='${i}'>${i}</option>`;
    }
    if (simplifySelectHtml(editItemRowIndex.innerHTML) !== editItemRowIndexHtml) {
      editItemRowIndex.innerHTML = editItemRowIndexHtml;
    }

    this.reset();
  }

  /**
   * <en_us>Change the "Edit area, Controls being edited" drop-down list value</en_us>
   * <zh_cn>更改“编辑区，正在编辑的控件”下拉列表值</zh_cn>
   * <zh_tw>更改“編輯區，正在編輯的控件”下拉列表值</zh_tw>
   *
   * @private
   * @param {string} id <en_us>Message bridge editing control id</en_us><zh_cn>消息桥正编辑控件id</zh_cn><zh_tw>消息橋正編輯控件id</zh_tw>
   * @param {boolean} [notClick=false] <en_us>Whether you do not click on the upload image control automatically to avoid error pop-up dialog box</en_us><zh_cn>是否不自动点击上传图片控件，以避免错误弹出对话框</zh_cn><zh_tw>是否不自動點擊上傳圖片控件，以避免錯誤彈出對話框</zh_tw>
   * @memberof EditArea
   */
  private changeEditItemId(id: string, notClick: boolean = false) {
    messageBridge.Id = id;
    updateElementByIdAndConfig(id, notClick);

    const fixedId = id.includes('-cell-') ? id.split('-cell-')[0].concat('-cell') : id;
    editItem.value = fixedId;

    switch (fixedId) {
      case EditItemValues.LeftPageSubject:
      case EditItemValues.LeftPageName:
      case EditItemValues.LeftPageSeatNumber:
      case EditItemValues.LeftPageDate:

      case EditItemValues.RightPageSubject:
      case EditItemValues.RightPageName:
      case EditItemValues.RightPageSeatNumber:
      case EditItemValues.RightPageDate:
        editItemIsShowRow.style.display = 'flex';
        break;
      case EditItemValues.LeftPageCell:
      case EditItemValues.RightPageCell:
      default:
        editItemIsShowRow.style.display = 'none';
        break;
    }

    switch (fixedId) {
      case EditItemValues.LeftPageSubject:
      case EditItemValues.RightPageSubject:
        // case EditItemValues.LeftPageName:
        // case EditItemValues.RightPageName:

        // case EditItemValues.LeftPageSeatNumber:
        // case EditItemValues.RightPageSeatNumber:

        // case EditItemValues.LeftPageDate:
        // case EditItemValues.RightPageDate:
        editItemTextRow.style.display = 'flex';
        break;
      default:
        editItemTextRow.style.display = 'none';
        break;
    }

    switch (fixedId) {
      case EditItemValues.LeftPageSubject:
      case EditItemValues.RightPageSubject:
        editItemTextSetButtonRow1.style.display = 'flex';
        editItemTextSetButtonRow2.style.display = 'flex';
        break;
      default:
        editItemTextSetButtonRow1.style.display = 'none';
        editItemTextSetButtonRow2.style.display = 'none';
        break;
    }

    switch (fixedId) {
      case EditItemValues.LeftPageDate:
      case EditItemValues.RightPageDate:
        editItemDateKindRow.style.display = 'flex';
        editItemDateRow.style.display = 'flex';
        break;
      default:
        editItemDateKindRow.style.display = 'none';
        editItemDateRow.style.display = 'none';
        break;
    }

    switch (fixedId) {
      case EditItemValues.LeftPageCell:
      case EditItemValues.RightPageCell:
        editItemCellRow.style.display = 'flex';
        editItemImageFileRow.style.display = 'flex';
        editItemImageRow.style.display = 'flex';
        editItemImageButtonRow.style.display = 'flex';
        break;
      default:
        editItemCellRow.style.display = 'none';
        editItemImageFileRow.style.display = 'none';
        editItemImageRow.style.display = 'none';
        editItemImageButtonRow.style.display = 'none';
        break;
    }
  }

  /**
   * <en_us>Processing Event: The item being edited has been changed</en_us>
   * <zh_cn>处理事件：正编辑的项已更改</zh_cn>
   * <zh_tw>處理事件：正編輯的項已更改</zh_tw>
   *
   * @private
   * @memberof EditArea
   */
  private handleEditItemChanged() {
    const id = editItem.value;

    switch (id) {
      case EditItemValues.LeftPageCell:
        // this.changeEditItemId('left-page-cell-r1c1');
        this.changeEditItemId('left-page-cell-r1c1', true);
        break;
      case EditItemValues.RightPageCell:
        // this.changeEditItemId('right-page-cell-r1c1');
        this.changeEditItemId('right-page-cell-r1c1', true);
        break;
      default:
        this.changeEditItemId(id);
        break;
    }
  }

  /**
   * <en_us>Reset the edit area control to default value</en_us>
   * <zh_cn>重置编辑区控件到默认值</zh_cn>
   * <zh_tw>重置編輯區控件到默認值</zh_tw>
   *
   * @private
   * @memberof EditArea
   */
  private reset() {
    editItemIsShow.checked = Default.EditItemIsShow;
    editItemText.value = Default.EditItemText;
    editItemDateKind.value = Default.EditItemDateKind;
    editItemDate.value = Default.EditItemDate;
    editItemRowIndex.value = Default.EditItemRowIndex;
    editItemColIndex.value = Default.EditItemColIndex;

    editItemImage.setAttribute('src', Default.EditItemImage);
  }
}

/**
 * <en_us>Get the corresponding configuration item through id (if it is a grid, it will be obtained from idToValueMap; otherwise, it will be obtained from idToDataMap), thereby updating the corresponding controls in the editing area</en_us>
 * <zh_cn>通过id获取相应配置项（如果是格子，则从idToValueMap获取；否则，从idToDataMap获取），从而更新编辑区相应控件</zh_cn>
 * <zh_tw>通過id獲取相應配置項（如果是格子，則從idToValueMap獲取；否則，從idToDataMap獲取），從而更新編輯區相應控件</zh_tw>
 *
 * @param {string} id <en_us>Control id that is edited in the editing area</en_us><zh_cn>编辑区正编辑的控件id</zh_cn><zh_tw>編輯區正編輯的控件id</zh_tw>
 * @param {boolean} [notClick=false] <en_us>Whether you do not click on the upload image control automatically to avoid error pop-up dialog box</en_us><zh_cn>是否不自动点击上传图片控件，以避免错误弹出对话框</zh_cn><zh_tw>是否不自動點擊上傳圖片控件，以避免錯誤彈出對話框</zh_tw>
 */
function updateElementByIdAndConfig(id: string, notClick: boolean = false): void {
  const isCell = id.includes('-cell-');
  const map = isCell ? config.idToValueMap[id.startsWith('left-') ? 'left-page-cells' : 'right-page-cells'].filter((o: { id: string }) => o.id === id)[0] : config.idToDataMap[id];
  if (typeof map === 'undefined') {
    return;
  }

  const {
    isShow, // boolean
    text, // string
    date, // Date
    kind, // string
    row, // number
    col, // number
    image, // string
  } = map;

  // 通过this.messageBridge.Id，对相关控件赋值
  switch (id) {
    case EditItemValues.LeftPageSubject:
    case EditItemValues.RightPageSubject:

    case EditItemValues.LeftPageName:
    case EditItemValues.RightPageName:

    case EditItemValues.LeftPageSeatNumber:
    case EditItemValues.RightPageSeatNumber:

    case EditItemValues.LeftPageDate:
    case EditItemValues.RightPageDate:
      editItemIsShow.checked = isShow;
      break;
    case EditItemValues.LeftPageCell:
    case EditItemValues.RightPageCell:
    default:
      if (id.includes('-cell-')) {
        // 'left-page-cell-r1c1' / 'right-page-cell-r1c1'
        editItemRowIndex.value = row.toString();
        editItemColIndex.value = col.toString();

        editItemImage.src = image;

        !notClick && editItemImageFile.click();
      }
      break;
  }

  switch (id) {
    // text => editItemText
    case EditItemValues.LeftPageSubject:
    case EditItemValues.RightPageSubject:
      editItemText.value = text;
      break;
    case EditItemValues.LeftPageDate:
    case EditItemValues.RightPageDate:
      editItemDateKind.value = kind;
      editItemDate.value = date;
      break;
    default:
      break;
  }
}

/**
 * <en_us>Simplifies the drop-down html to compare the newly passed values with the html value of the existing drop-down control (the same will not be updated).
 * If it is not simplified, it will be updated every time (because the browser will automatically optimize the html after assignment)</en_us>
 * <zh_cn>简化下拉列表html，以便对比新传入的值与现有下拉列表控件的html值（相同则不更新）。如果不进行简化，则每次必定更新（因为赋值后会由浏览器自动优化html）</zh_cn>
 * <zh_tw>簡化下拉列表html，以便對比新傳入的值與現有下拉列表控件的html值（相同則不更新）。如果不進行簡化，則每次必定更新（因為賦值後會由瀏覽器自動優化html）</zh_tw>
 *
 * @param {string} html <en_us>HTML value of existing drop-down list control</en_us><zh_cn>现有下拉列表控件的html值</zh_cn><zh_tw>現有下拉列表控件的html值</zh_tw>
 * @return {string} <en_us>The html value of the simplified existing drop-down list control</en_us><zh_cn>简化后的现有下拉列表控件的html值</zh_cn><zh_tw>簡化後的現有下拉列表控件的html值</zh_tw>
 */
function simplifySelectHtml(html: string): string {
  return html
    .replace(/disabled=""/g, 'disabled')
    .replace(/="/g, "='")
    .replace(/">/g, "'>");
}
