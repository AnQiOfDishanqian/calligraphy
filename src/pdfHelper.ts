/*
 * pdfHelper.ts
 *
 * Created on Sep 23, 2025 13:15:13
 * Copyright (c) 2025 AnQi of Dishanqian
 *
 * <en_us>Purpose: Generate page through canvas to generate pdf</en_us>
 * <zh_cn>用途：将页面通过canvas生成pdf</zh_cn>
 * <zh_tw>用途：將頁面通過canvas生成pdf</zh_tw>
 */

// https://www.npmjs.com/package/html2canvas
// https://github.com/niklasvh/html2canvas
// https://html2canvas.hertzen.com/
// https://github.com/niklasvh/html2canvas-proxy-nodejs
// https://html2canvas.hertzen.com/documentation

// https://www.npmjs.com/package/jspdf

// https://developer.mozilla.org/zh-CN/docs/Web/API/HTMLCanvasElement/toBlob

// https://corsfix.com/blog/tainted-canvas
// https://stackoverflow.com/questions/73861719/unable-to-clone-canvas-as-it-is-tainted-html2canvas
// https://github.com/niklasvh/html2canvas/issues/1614

import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { DPIHelper } from './DPIHelper';

/**
 * <en_us>Preprocessing, obtain paper width and height, and ensure that the crossOrigin attribute is set to anonymous for the two elements of img and svg.
 </en_us>
 * <zh_cn>预处理，获取纸张宽高，确保img和svg两类元素设置crossOrigin属性为anonymous。</zh_cn>
 * <zh_tw>預處理，獲取紙張寬高，確保img和svg兩類元素設置crossOrigin屬性為anonymous。
 </zh_tw>
 *
 * @param {boolean} isLandscape <en_us>Is the paper horizontal?</en_us><zh_cn>纸张是否横版</zh_cn><zh_tw>紙張是否橫版</zh_tw>
 * @param {string} paperSize <en_us>Paper type, such as A4, A3, etc.</en_us><zh_cn>纸型，如A4、A3等</zh_cn><zh_tw>紙型，如A4、A3等</zh_tw>
 * @return {
 * <en_us>Paper width (unit: mm)</en_us><zh_cn>纸张宽度（单位：毫米）</zh_cn><zh_tw>紙張寬度（單位：毫米）</zh_tw>
 * PAPER_WIDTH: number;
 * <en_us>Paper height (unit: mm)</en_us><zh_cn>纸张高度（单位：毫米）</zh_cn><zh_tw>紙張高度（單位：毫米）</zh_tw>
 * PAPER_HEIGHT: number;
 * }  <en_us>Paper width and height dimensions</en_us><zh_cn>纸张宽高尺寸</zh_cn><zh_tw>紙張寬高尺寸</zh_tw>
 */
function prepare(
  isLandscape: boolean,
  paperSize: string
): {
  PAPER_WIDTH: number;
  PAPER_HEIGHT: number;
} {
  let PAPER_WIDTH = 210;
  let PAPER_HEIGHT = 297;
  switch (paperSize) {
    case 'A3':
      PAPER_WIDTH = isLandscape ? 420 : 297;
      PAPER_HEIGHT = isLandscape ? 297 : 420;
      break;
    case 'A4':
      PAPER_WIDTH = isLandscape ? 297 : 210;
      PAPER_HEIGHT = isLandscape ? 210 : 297;
      break;
    case 'A5':
      PAPER_WIDTH = isLandscape ? 210 : 148.5;
      PAPER_HEIGHT = isLandscape ? 148.5 : 210;
      break;
    default:
      break;
  }

  const body = document.body;

  const imgElementCollection = body.getElementsByTagName('img');
  const imgElementCount = imgElementCollection.length;
  for (let i = 0; i < imgElementCount; ++i) {
    (imgElementCollection[i] as any).crossOrigin = 'anonymous';
  }

  const svgElementCollection = body.getElementsByTagName('svg');
  const svgElementCount = svgElementCollection.length;
  for (let i = 0; i < svgElementCount; ++i) {
    (svgElementCollection[i] as any).crossOrigin = 'anonymous';
  }

  return {
    PAPER_WIDTH,
    PAPER_HEIGHT,
  };
}

/** @type {string} <en_us>Image extension in canvas</en_us><zh_cn>画布canvas中图片扩展名</zh_cn><zh_tw>畫布canvas中圖片擴展名</zh_tw>*/
const PDF_IMAGE_EXTENSTION = 'JPEG';

/**
 * <en_us>Simplified Chinese</en_us>
 * <zh_cn>简体中文</zh_cn>
 * <zh_tw>簡體中文</zh_tw>
 *
 *
 * @param {{
 * <en_us>Image Data</en_us><zh_cn>图片数据</zh_cn><zh_tw>圖片數據</zh_tw>
 *     img: any;
 * <en_us>Canvas Width</en_us><zh_cn>画布宽度</zh_cn><zh_tw>畫布寬度</zh_tw>
 *     width: number;
 * <en_us>Canvas Height</en_us><zh_cn>画布高度</zh_cn><zh_tw>畫布高度</zh_tw>
 *     height: number;
 * <en_us>Width on the left side of the canvas</en_us><zh_cn>画布左侧宽度</zh_cn><zh_tw>畫布左側寬度</zh_tw>
 *     left: number;
 * <en_us>High on the upper side of the picture</en_us><zh_cn>图片上侧高度</zh_cn><zh_tw>圖片上側高度</zh_tw>
 *     top: number;
 *   }[]} pdfPageDataArray <en_us>Array: pdf page data</en_us><zh_cn>数组：pdf页面数据</zh_cn><zh_tw>數組：pdf頁面數據</zh_tw>
 * @param {jsPDF} pdf <en_us>pdf object</en_us><zh_cn>pdf对象</zh_cn><zh_tw>pdf對象</zh_tw>
 * @param {string} title <en_us>pdf file name</en_us><zh_cn>pdf文件名</zh_cn><zh_tw>pdf文件名</zh_tw>
 * @param {HTMLElement[]} printableArray <en_us>TODO Is it not available to be tested?</en_us><zh_cn>TODO 待测试是否用不到</zh_cn><zh_tw>TODO 待測試是否用不到</zh_tw>
 */
function finishDone(
  pdfPageDataArray: {
    /** <en_us>Image Data</en_us><zh_cn>图片数据</zh_cn><zh_tw>圖片數據</zh_tw> */
    img: any;
    /** <en_us>Canvas Width</en_us><zh_cn>画布宽度</zh_cn><zh_tw>畫布寬度</zh_tw> */
    width: number;
    /** <en_us>Canvas Height</en_us><zh_cn>画布高度</zh_cn><zh_tw>畫布高度</zh_tw> */
    height: number;
    /** <en_us>Width on the left side of the canvas</en_us><zh_cn>画布左侧宽度</zh_cn><zh_tw>畫布左側寬度</zh_tw> */
    left: number;
    /** <en_us>High on the upper side of the picture</en_us><zh_cn>图片上侧高度</zh_cn><zh_tw>圖片上側高度</zh_tw> */
    top: number;
  }[],
  pdf: jsPDF,
  title: string,
  printableArray: HTMLElement[]
) {
  pdfPageDataArray.forEach((pageData, pageIndex: number) => {
    if (pageIndex > 0) {
      pdf.addPage();
    }
    const { img, width, height, left, top } = pageData;
    pdf.addImage(img, PDF_IMAGE_EXTENSTION, dpiHelper.convertPxToMm(left), dpiHelper.convertPxToMm(top), width, height);
  });
  pdf.save(title.concat('.pdf'));
  printableArray.forEach((_printableElement, index) => {
    (document as any).getElementById('canvas'.concat(index.toString())).remove();
  });
}

/** @type {DPIHelper} <en_us>Used to assist in converting pixels and millimeters</en_us><zh_cn>用于辅助转换像素与毫米</zh_cn><zh_tw>用於輔助轉換像素與毫米</zh_tw>*/
const dpiHelper = new DPIHelper();

/** @type {number} <en_us>Canvas canvas reduction ratio (reducing can improve the sharpness of the generated image in the PDF, but will increase the file size)</en_us><zh_cn>画布canvas缩小比例（缩小可提高所生成的pdf中图片清晰度，但会增加文件尺寸）</zh_cn><zh_tw>畫布canvas縮小比例（縮小可提高所生成的pdf中圖片清晰度，但會增加文件尺寸）</zh_tw>*/
const canvasScale = 0.25;

/**
 * <en_us>Save all contents of the current page body as a pdf file (only one page)</en_us>
 * <zh_cn>将当前页面body所有内容转存为一个的pdf文件（仅一页）</zh_cn>
 * <zh_tw>將當前頁面body所有內容轉存為一個的pdf文件（僅一頁）</zh_tw>
 *
 * @export
 * @param {boolean} isLandscape <en_us>Is the paper horizontal?</en_us><zh_cn>纸张是否横版</zh_cn><zh_tw>紙張是否橫版</zh_tw>
 * @param {string} paperSize <en_us>Paper type name, such as A4, A3, etc.</en_us><zh_cn>纸张类型名，如A4、A3等</zh_cn><zh_tw>紙張類型名，如A4、A3等</zh_tw>
 * @param {string} title <en_us>Page title, also used as report file name</en_us><zh_cn>页面标题，同时也用作报表文件名</zh_cn><zh_tw>頁面標題，同時也用作報表文件名</zh_tw>
 * @param {number} [leftOffset=1] <en_us> Used to correct the defect of the generated pdf offset to the right (default 1px)</en_us><zh_cn>用于修正所生成的pdf向右偏移的缺陷（默认1px）</zh_cn><zh_tw>用於修正所生成的pdf向右偏移的缺陷（默認1px）</zh_tw>
 */
export function saveAsPdf(isLandscape: boolean, paperSize: string, title: string, leftOffset: number = 1) {
  const { PAPER_WIDTH, PAPER_HEIGHT } = prepare(isLandscape, paperSize);

  // <en_us>Convert all child elements of the body into "printable elements" (if there are other types of invisible elements, it is advisable to filter it)</en_us>
  // <zh_cn>将body所有子元素转为“可打印元素”（如果有其它类型的不可见元素，宜过滤下）</zh_cn>
  // <zh_tw>將body所有子元素轉為“可打印元素”（如果有其它類型的不可見元素，宜過濾下）</zh_tw>
  const body = document.body;

  const printableList = body.childNodes;
  const count = printableList.length;
  const printableArray: Array<HTMLElement> = [];
  for (let index = 0; index < count; ++index) {
    const printableElement = printableList[index];
    printableArray.push(printableElement as HTMLElement);
  }

  // <en_us>Array: canvas, used to remove the corresponding canvas after turning page elements into picture information.
 </en_us>
  // <zh_cn>数组：canvas，用于转页面元素到图片信息后移除相应canvas。</zh_cn>
  // <zh_tw>數組：canvas，用於轉頁面元素到圖片信息後移除相應canvas。
 </zh_tw>
  const canvasArray: Array<HTMLCanvasElement> = [];

  // <en_us>Array: pdf page data</en_us>
  // <zh_cn>数组：pdf页面数据</zh_cn>
  // <zh_tw>數組：pdf頁面數據</zh_tw>
  const pdfPageDataArray: Array<{
    img: any;
    width: number;
    height: number;
    left: number;
    top: number;
  }> = [];

  /**
   * <en_us>Convert the printable element array into pdf page image information and add it to the corresponding pdfPageDataArray</en_us>
   * <zh_cn>将可打印元素数组转为pdf页面图片信息，添加到相应pdfPageDataArray中</zh_cn>
   * <zh_tw>將可打印元素數組轉為pdf頁面圖片信息，添加到相應pdfPageDataArray中</zh_tw>
   *
   * @param {Array<HTMLElement>} printableArray <en_us>Array: Printable elements</en_us><zh_cn>数组：可打印的元素</zh_cn><zh_tw>數組：可打印的元素</zh_tw>
   * @return {Promise}  <en_us>Add pdf</en_us><zh_cn>添加pdf</zh_cn><zh_tw>添加pdf</zh_tw>
   */
  function addPdfPage(printableArray: Array<HTMLElement>) {
    return new Promise(function (resolve, _reject) {
      printableArray.forEach((pageElement: HTMLElement, index: number) => {
        (pageElement as any).crossOrigin = 'anonymous';

        // <en_us>Get the actual width and height of the element and the left top four attributes (px)</en_us>
        // <zh_cn>获取元素的实际宽高左顶四属性（px）</zh_cn>
        // <zh_tw>獲取元素的實際寬高左頂四屬性（px）</zh_tw>
        const width = pageElement.offsetWidth;
        const height = pageElement.offsetHeight;
        const left = pageElement.offsetLeft;
        const top = pageElement.offsetTop;

        const commonOption = {
          width,
          height,

          useCORS: true,
          allowTaint: true,

          foreignObjectRendering: true,
        };

        // <en_us>Use left and top symmetrical, so both left and top must be multiplied by 2</en_us>
        // <zh_cn>使用左右对称、上下对称的方式，所以left和top都要乘以2</zh_cn>
        // <zh_tw>使用左右對稱、上下對稱的方式，所以left和top都要乘以2</zh_tw>
        const widthIncrementScale = 2;

        // <en_us>Reducing the size can improve accuracy (image sharpness)</en_us>
        // <zh_cn>缩小尺寸可提高精度（图片清晰度）</zh_cn>
        // <zh_tw>縮小尺寸可提高精度（圖片清晰度）</zh_tw>
        const canvasWidth = (width + left * widthIncrementScale) * canvasScale;
        const canvasHeight = (height + top * widthIncrementScale) * canvasScale;
        const widthScale = canvasWidth / dpiHelper.convertMmToPx(PAPER_WIDTH);
        const heightScale = canvasHeight / dpiHelper.convertMmToPx(PAPER_HEIGHT);
        const useWidthFixHeight = widthScale < heightScale;
        const scale = useWidthFixHeight ? widthScale : heightScale;

        const canvas = document.createElement('canvas');
        canvas.setAttribute('class', 'canvas-pdf');
        canvas.setAttribute('id', 'canvas_'.concat(index.toString()));

        canvas.width = canvasWidth;
        canvas.height = canvasHeight;
        (canvas as any).crossOrigin = 'anonymous';
        body.appendChild(canvas);
        canvasArray.push(canvas);

        (canvas.getContext('2d') as CanvasRenderingContext2D).scale(1, 1);

        // <en_us>To original size</en_us>
        // <zh_cn>转原始尺寸</zh_cn>
        // <zh_tw>轉原始尺寸</zh_tw>
        html2canvas(pageElement, {
          ...commonOption,
          scale: 1 / scale,
          canvas,
          width: canvasWidth / canvasScale,
          height: canvasHeight / canvasScale,

          // <en_us>Move in reverse, the negative number moves to the lower right. I don't know why there is a little deviation, so I later passed leftOffset (default 1px) to correct</en_us>
          // <zh_cn>反向移动，负数向右下方移动，不知道为什么有一点点偏离，所以后来传入leftOffset（默认1px）来修正</zh_cn>
          // <zh_tw>反向移動，負數向右下方移動，不知道為什麼有一點點偏離，所以後來傳入leftOffset（默認1px）來修正</zh_tw>
          x: -left + leftOffset,
          y: -top,
        }).then((canvas: HTMLCanvasElement) => {
          pdfPageDataArray.push({
            img: canvas.toDataURL('image/jpeg', 1.0),
            width: PAPER_WIDTH,
            height: PAPER_HEIGHT,
            left: -dpiHelper.convertPxToMm(1),
            top: 0,
          });

          if (count === pdfPageDataArray.length) {
            canvasArray.forEach((canvas) => {
              body.removeChild(canvas);
            });
            resolve(null as unknown);
          }
        });
      });
    });
  }

  // <en_us>Formal export of pdf</en_us>
  // <zh_cn>正式导出pdf</zh_cn>
  // <zh_tw>正式導出pdf</zh_tw>
  const pdf = new jsPDF(isLandscape ? 'landscape' : 'portrait', 'mm', paperSize.toLocaleLowerCase());
  addPdfPage(printableArray).then(function () {
    finishDone(pdfPageDataArray, pdf, title, printableArray);
  });
}
