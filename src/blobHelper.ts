/*
 * blobHelper.ts
 *
 * Created on Sep 23, 2025 14:26:46
 * Copyright (c) 2025 AnQi of Dishanqian
 *
 * <en_us>Purpose: Provide blob object-related export methods</en_us>
 * <zh_cn>用途：提供blob对象相关导出方法</zh_cn>
 * <zh_tw>用途：提供blob對象相關導出方法</zh_tw>
 */

/**
 * <en_us>Storage the blob object with the specified file name</en_us>
 * <zh_cn>将blob对象以指定文件名存储</zh_cn>
 * <zh_tw>將blob對像以指定文件名存儲</zh_tw>
 *
 * @param {Blob} blob <en_us>blob object, the caller has preprocessed</en_us><zh_cn>blob对象，调用方已预处理</zh_cn><zh_tw>blob對象，調用方已預處理</zh_tw>
 * @param {string} filename <en_us>File name with extension</en_us><zh_cn>含扩展名的文件名</zh_cn><zh_tw>含擴展名的文件名</zh_tw>
 */
function exportFile(blob: Blob, filename: string) {
  if ('msSaveOrOpenBlob' in navigator) {
    (
      window.navigator as unknown as {
        msSaveOrOpenBlob: (blob: Blob, filename: string) => void;
      }
    ).msSaveOrOpenBlob(blob, filename);
  } else {
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a') as HTMLAnchorElement;
    link.href = url;
    link.setAttribute('download', filename);
    link.click();
  }
}

/**
 * <en_us>Export configuration files with specified file name (including extension)</en_us>
 * <zh_cn>以指定文件名（含扩展名）导出配置文件</zh_cn>
 * <zh_tw>以指定文件名（含擴展名）導出配置文件</zh_tw>
 *
 * @export
 * @param {object} config <en_us>Configuration Object</en_us><zh_cn>配置对象</zh_cn><zh_tw>配置對象</zh_tw>
 * @param {string} configFilename <en_us>Configuration file name</en_us><zh_cn>配置文件名</zh_cn><zh_tw>配置文件名</zh_tw>
 */
export function exportConfigByBlob(config: object, configFilename: string) {
  const blob = new Blob([JSON.stringify(config)], {
    type: 'application/json',
  });

  exportFile(blob, configFilename);
}

/**
 * <en_us>Storage the blob object as an image with the specified file name</en_us>
 * <zh_cn>将blob对象以指定文件名存储为图像</zh_cn>
 * <zh_tw>將blob對像以指定文件名存儲為圖像</zh_tw>
 *
 * @export
 * @param {Blob} blob <en_us>The blob object corresponding to the image has been preprocessed by the caller</en_us><zh_cn>图片对应的blob对象，调用方已预处理</zh_cn><zh_tw>圖片對應的blob對象，調用方已預處理</zh_tw>
 * @param {string} filename <en_us>Image file name with extension</en_us><zh_cn>含扩展名的图像文件名</zh_cn><zh_tw>含擴展名的圖像文件名</zh_tw>
 */
export function exportImageByBlob(blob: Blob, filename: string) {
  exportFile(blob, filename);
}
