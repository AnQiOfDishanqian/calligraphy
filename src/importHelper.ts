/*
 * importHelper.ts
 *
 * Created on Sep 23, 2025 13:18:34
 * Copyright (c) 2025 AnQi of Dishanqian
 *
 * <en_us> Purpose: Create an input object (type file) that is not attached to the page, bind the corresponding update event,
 * and "virtual click" when needed to import the configuration.
 * It can be further encapsulated into multiple elements, corresponding to different import requirements</en_us>
 * <zh_cn>用途：创建一个不附加到页面的input对象（类型为file），绑定相应更新事件，并在需要时“虚拟点击”以导入配置。可进一步封装成多个元素，对应不同的导入需求</zh_cn>
 * <zh_tw>用途：創建一個不附加到頁面的input對象（類型為file），綁定相應更新事件，並在需要時“虛擬點擊”以導入配置。
 * 可進一步封裝成多個元素，對應不同的導入需求</zh_tw>
 */
import type { Config } from './config';

/** @type {HTMLInputElement}
 * <en_us>Import the input element (type file) used to select the local configuration file and import the</en_us>
 * <zh_cn>导入所用input元素（type为file），用于选择本地配置文件，导入</zh_cn>
 * <zh_tw>導入所用input元素（type為file），用於選擇本地配置文件，導入</zh_tw>*/
const importInputFileElement = document.createElement('input') as HTMLInputElement;
importInputFileElement.setAttribute('type', 'file');

/**
 * <en_us>Bind the "Import File" element and the corresponding "Select Success Event"</en_us>
 * <zh_cn>绑定“导入文件”元素与相应“选择成功事件”</zh_cn>
 * <zh_tw>綁定“導入文件”元素與相應“選擇成功事件”</zh_tw>
 *
 * @export
 * @param {(newConfig: Config) => void} fn
 * <en_us>Select a successful event and callback to update the current config object, interface, report, etc.</en_us>
 * <zh_cn>选择成功事件，回调以更新当前config对象、界面及报表等</zh_cn>
 * <zh_tw>選擇成功事件，回調以更新當前config對象、界面及報表等</zh_tw>
 */
export function bindImportByUploadingFileChangeEvent(fn: (newConfig: Config) => void) {
  importInputFileElement.addEventListener('change', () => {
    if (!importInputFileElement.files) return;

    const selectedFile = importInputFileElement.files[0];

    const reader = new FileReader();
    reader.readAsText(selectedFile);

    reader.onload = function () {
      const result = this.result as string;
      const newConfig = JSON.parse(result);

      fn(newConfig);
    };
  });
}

/**
 * <en_us>Virtual click to display the "Open File" dialog box</en_us>
 * <zh_cn>虚拟点击，以显示“打开文件”对话框</zh_cn>
 * <zh_tw>虛擬點擊，以顯示“打開文件”對話框</zh_tw>
 *
 * @export
 */
export function importByUploadingFile() {
  importInputFileElement.click();
}
