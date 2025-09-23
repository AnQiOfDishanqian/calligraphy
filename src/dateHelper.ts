/*
 * dateHelper.ts
 *
 * Created on Sep 23, 2025 14:31:30
 * Copyright (c) 2025 AnQi of Dishanqian
 *
 * <en_us>Purpose: Provide date assistive method</en_us>
 * <zh_cn>用途：提供日期辅助方法</zh_cn>
 * <zh_tw>用途：提供日期輔助方法</zh_tw>
 */

/**
 * <en_us>Get the corrected date (8 means that the time in Beijing in China is +8 hours, please modify this parameter according to your own time zone)</en_us>
 * <zh_cn>获取修正后的日期（8表示中国北京时间为+8小时，请根据您自己的时区修改此参数）</zh_cn>
 * <zh_tw>獲取修正後的日期（8表示中國北京時間為+8小時，請根據您自己的時區修改此參數）</zh_tw>
 *
 * @export
 * @param {Date} date <en_us>Date object before correction</en_us><zh_cn>修正前的日期对象</zh_cn><zh_tw>修正前的日期對象</zh_tw>
 * @return {Date}  <en_us>Date object modified according to the time zone</en_us><zh_cn>根据所在时区修正后的日期对象</zh_cn><zh_tw>根據所在時區修正後的日期對象</zh_tw>
 */
export function getFixedDate(date: Date): Date {
  return new Date(date.getTime() + 1000 * 3600 * 8);
}

/**
 * <en_us>Fix the date and convert it to a string, replace or clear some characters - replace T to space, clear .000 and Z</en_us>
 * <zh_cn>修正日期并转为字符串，替换或清除一些字符——替换T到空格，清除.000与Z</zh_cn>
 * <zh_tw>修正日期並轉為字符串，替換或清除一些字符——替換T到空格，清除.000與Z</zh_tw>
 *
 * @export
 * @param {Date} date <en_us>Date object to be corrected and converted</en_us><zh_cn>要修正与转换的日期对象</zh_cn><zh_tw>要修正與轉換的日期對象</zh_tw>
 * @return {string}  <en_us>Fixed the result of converting strings after date (replace T to space, clear .000 and Z)</en_us><zh_cn>修正日期后转换字符串的结果（替换T到空格，清除.000与Z）</zh_cn><zh_tw>修正日期後轉換字符串的結果（替換T到空格，清除.000與Z）</zh_tw>
 */
export function getFixedDateString(date: Date): string {
  return getFixedDate(date).toISOString().replace('T', ' ').replace('.000', '').replace('Z', '');
}

/**
 * <en_us>Fix the current time, convert the string and fine-tune</en_us>
 * <zh_cn>修正当前时间、转字符串并进行微调</zh_cn>
 * <zh_tw>修正當前時間、轉字符串並進行微調</zh_tw>
 *
 * @export
 * @return {string}  <en_us>Fix the result of correcting the current time, converting strings and fine-tuning</en_us><zh_cn>修正当前时间、转字符串并进行微调的结果</zh_cn><zh_tw>修正當前時間、轉字符串並進行微調的結果</zh_tw>
 */
export function getNowFixedDateString(): string {
  return getFixedDateString(new Date());
}

/**
 * <en_us>Convert the current time to the appropriate file name timestamp suffix</en_us>
 * <zh_cn>转换当前时间到合适的文件名时间戳后缀</zh_cn>
 * <zh_tw>轉換當前時間到合適的文件名時間戳後綴</zh_tw>
 *
 * @export
 * @return {string}  <en_us>File name timestamp suffix corresponding to the current time</en_us><zh_cn>当前时间所对应的文件名时间戳后缀</zh_cn><zh_tw>當前時間所對應的文件名時間戳後綴</zh_tw>
 */
export function getNowFilenamePostfix(): string {
  return getNowFixedDateString().split('.')[0].replace(/ /g, '_').replace(/:/g, '').replace(/-/g, '');
}

/**
 * <en_us>Format the date value of the date selection control of the "Calligraphy Tool" to the corresponding string</en_us>
 * <zh_cn>格式化“书法工具”的日期选择控件的日期值到相应字符串</zh_cn>
 * <zh_tw>格式化“書法工具”的日期選擇控件的日期值到相應字符串</zh_tw>
 *
 * @export
 * @param {Date} date <en_us>Date value of the date selection control for "Calligraphy Tools"</en_us><zh_cn>“书法工具”的日期选择控件的日期值</zh_cn><zh_tw>“書法工具”的日期選擇控件的日期值</zh_tw>
 * @return {string}  <en_us>The string corresponding to the date value of the date selection control of the "Calligraphy Tool"</en_us><zh_cn>“书法工具”的日期选择控件的日期值对应的字符串</zh_cn><zh_tw>“書法工具”的日期選擇控件的日期值對應的字符串</zh_tw>
 */
export function getDateValue(date: Date): string {
  // (new Date()).toLocaleDateString()
  // '17/09/2025' =>  '2025-09-17'
  const [day, month, year] = date.toLocaleDateString().split('/');
  return [year, month, day].join('-');
}

/**
 * <en_us>Async method: execute the asynchronous method and display the number of seconds used</en_us>
 * <zh_cn>异步方法：执行异步方法并显示所用秒数</zh_cn>
 * <zh_tw>異步方法：執行異步方法並顯示所用秒數</zh_tw>
 *
 * @export
 * @param {(params: any) => any} done <en_us>Asynchronous method that needs to display the number of seconds consumed</en_us><zh_cn>需要显示所消耗秒数的异步方法</zh_cn><zh_tw>需要顯示所消耗秒數的異步方法</zh_tw>
 * @param {any[]} params <en_us>Asynchronous method corresponding parameters (any type, any number)</en_us><zh_cn>异步方法相应参数（任意类型、任意数量）</zh_cn><zh_tw>異步方法相應參數（任意類型、任意數量）</zh_tw>
 * @return {any}  <en_us>Asynchronous method execution result</en_us><zh_cn>异步方法执行结果</zh_cn><zh_tw>異步方法執行結果</zh_tw>
 */
export async function doAndShowUsedSecondsSync(done: (params: any[]) => any, params: any[]) {
  const startTime = new Date();
  console.log(getFixedDateString(startTime));

  const result = await done(params);

  const endTime = new Date();
  console.log(getFixedDateString(endTime));
  console.log(`${(endTime.getTime() - startTime.getTime()) / 1000} seconds.`);

  return result;
}
