/*
 * DPIHelper.ts
 *
 * Created on Sep 23, 2025 14:33:22
 * Copyright (c) 2025 AnQi of Dishanqian
 *
 * <en_us>Purpose: Obtain the current device millimeter and pixel conversion ratio, and provide corresponding conversion methods</en_us>
 * <zh_cn>用途：获取当前设备毫米与像素互转比例，提供相应的转换方法</zh_cn>
 * <zh_tw>用途：獲取當前設備毫米與像素互轉比例，提供相應的轉換方法</zh_tw>
 */

export class DPIHelper {
  /**
   * <en_us>Conversion ratio of millimeter to px</en_us>
   * <zh_cn>毫米转px的折算比例</zh_cn>
   * <zh_tw>毫米轉px的折算比例</zh_tw>
   *
   * @private
   * @memberof DPIHelper
   */
  private mmToPxScale = 0;

  /**
   * <en_us>Conversion ratio of px to millimeter</en_us>
   * <zh_cn>px转毫米的折算比例</zh_cn>
   * <zh_tw>px轉毫米的折算比例</zh_tw>
   *
   * @private
   * @memberof DPIHelper
   */
  private pxToMmScale = 0;

  /**
   * <en_us>Constructor: Create an instance object of the DPIHelper class</en_us>
   * <zh_cn>构造函数：创建DPIHelper类的一个实例对象</zh_cn>
   * <zh_tw>構造函數：創建DPIHelper類的一個實例對象</zh_tw>
   *
   * @memberof DPIHelper
   */
  constructor() {
    const screen = window.screen as unknown as { deviceXDPI?: number; deviceYDPI: number };

    const dpiArray: Array<number> = [];
    if (screen.deviceXDPI) {
      dpiArray.push(screen.deviceXDPI);
      dpiArray.push(screen.deviceYDPI);
    } else {
      const div = document.createElement('div');
      div.style.cssText = 'width:1in;height:1in;position:absolute;left:0px;top:0px;z-index:99;visibility:hidden';
      document.body.appendChild(div);
      dpiArray.push(parseInt(div.offsetWidth.toString()));
      dpiArray.push(parseInt(div.offsetHeight.toString()));
      document.body.removeChild(div);
    }

    const dpiX = dpiArray[0];
    this.mmToPxScale = dpiX / 25.4;
    this.pxToMmScale = 25.4 / dpiX;
  }

  /**
   * <en_us>Turn the px value to the corresponding millimeters</en_us>
   * <zh_cn>转px值到对应的毫米数</zh_cn>
   * <zh_tw>轉px值到對應的毫米數</zh_tw>
   *
   * @param {number} px <en_us>px value</en_us><zh_cn>px值</zh_cn><zh_tw>px值</zh_tw>
   * @return {number}  <en_us>The number of millimeters corresponding to the given px value.
 </en_us><zh_cn>给定的px值对应的毫米数。</zh_cn><zh_tw>給定的px值對應的毫米數。
 </zh_tw>
   * @memberof DPIHelper
   */
  public convertPxToMm(px: number): number {
    return px * this.pxToMmScale;
  }

  /**
   * <en_us>Turn millimeters to the corresponding px value</en_us>
   * <zh_cn>转毫米数到对应的px值</zh_cn>
   * <zh_tw>轉毫米數到對應的px值</zh_tw>
   *
   * @param {number} mm <en_us>Millimeters</en_us><zh_cn>毫米数</zh_cn><zh_tw>毫米數</zh_tw>
   * @return {number}  <en_us>The value of the corresponding px for the given millimeter.
 </en_us><zh_cn>给定的毫米数对应的px值。</zh_cn><zh_tw>給定的毫米數對應的px值。
 </zh_tw>
   * @memberof DPIHelper
   */
  public convertMmToPx(mm: number) {
    return mm * this.mmToPxScale;
  }

  /**
   * @readonly <en_us>Conversion ratio of millimeter to px</en_us><zh_cn>毫米转px的折算比例</zh_cn><zh_tw>毫米轉px的折算比例</zh_tw>
   * @memberof DPIHelper
   */
  public get MmToPxScale() {
    return this.mmToPxScale;
  }

  /**
   * @readonly <en_us>Conversion ratio of px to millimeter</en_us><zh_cn>px转毫米的折算比例</zh_cn><zh_tw>px轉毫米的折算比例</zh_tw>
   * @memberof DPIHelper
   */
  public get PxToMmScale() {
    return this.pxToMmScale;
  }
}
