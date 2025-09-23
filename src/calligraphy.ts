/*
 * calligraphy.ts
 *
 * Created on Sep 23, 2025 14:29:03
 * Copyright (c) 2025 AnQi of Dishanqian
 *
 * <en_us>Purpose: Calligraphy tool iframe inner layer page</en_us>
 * <zh_cn>用途：书法工具iframe内层页面</zh_cn>
 * <zh_tw>用途：書法工具iframe內層頁面</zh_tw>
 */
import { InnerPageCommand, type Message, MessageBridge, OuterPageCommand } from './messageBridge';
import { saveAsPdf } from './pdfHelper';

/** @type {Window}
 * <en_us>Interactive window, here is the window object of the previous page</en_us>
 * <zh_cn>交互窗口，这里是上一层页面的window对象</zh_cn>
 * <zh_tw>交互窗口，這裡是上一層頁面的window對象</zh_tw>
 */
const interactionWindow = (window as unknown as { parent: Window }).parent;

/** @type {MessageBridge}
 * <en_us>Message Bridge, please refer to the OuterPageCommand enumeration for specific list</en_us>
 * <zh_cn>消息桥，具体清单请参考OuterPageCommand枚举</zh_cn>
 * <zh_tw>消息橋，具體清單請參考OuterPageCommand枚舉</zh_tw>
 */
const messageBridge = new MessageBridge(interactionWindow, async (event: Event) => {
  const data = (event as MessageEvent).data;
  if (typeof data === 'undefined') {
    return;
  }
  // data, origin, source
  const { command, message } = (typeof data === 'object' ? data : JSON.parse(data)) as Message;

  switch (command) {
    case OuterPageCommand.Build:
      parseBuildMessage(message);
      break;
    case OuterPageCommand.SaveAsPdf:
      await parseSaveAsPdfMessage(message);
      break;
    default:
      break;
  }
});

/**
 * <en_us>Document body</en_us>
 * <zh_cn>文档body</zh_cn>
 * <zh_tw>文檔body</zh_tw>
 */
const body = document.body;
/**
 * <en_us>Page tags and file names</en_us>
 * <zh_cn>页面标签与文件名</zh_cn>
 * <zh_tw>頁面標籤與文件名</zh_tw>
 */
const titleElement = document.getElementById('title');
/**
 * <en_us>Dynamic style sheet element, in the parseBuildMessage() method, replace the content of the dynamic style sheet element</en_us>
 * <zh_cn>动态样式表元素，在parseBuildMessage()方法中，以此替换动态样式表元素的内容</zh_cn>
 * <zh_tw>動態樣式表元素，在parseBuildMessage()方法中，以此替換動態樣式表元素的內容</zh_tw>
 */
const dynamicStyleElement = document.getElementById('dynamic-style');

/**
 * <en_us>Processing "Report Generation" message</en_us>
 * <zh_cn>处理“生成报表”消息</zh_cn>
 * <zh_tw>處理“生成報表”消息</zh_tw>
 *
 * @param {string} message
 * <en_us>The parameters for generating a report are currently required to have three attributes: title corresponds to the page label and file name, css supplements the style sheet to the page, and html is the body's new html sub-content</en_us>
 * <zh_cn>生成报表的参数，当前要求三属性：title对应页面标签与文件名，css向页面补充样式表，html为body新html子内容</zh_cn>
 * <zh_tw>生成報表的參數，當前要求三屬性：title對應頁面標籤與文件名，css向頁面補充樣式表，html為body新html子內容</zh_tw>
 */
function parseBuildMessage(message: string) {
  const { title, css, html } = JSON.parse(message) as unknown as { title: string; css: string; html: string };
  (titleElement as HTMLDivElement).innerHTML = title;
  (dynamicStyleElement as HTMLDivElement).innerHTML = css;
  (body as HTMLDivElement).innerHTML = html;
}

/**
 * <en_us>Recursively find the first id of the specified element or its DOM tree until the root element appears (if none of them returns an empty string)</en_us>
 * <zh_cn>递归查找指定元素或其DOM树上层直到根元素出现的第一个id（如果都没有则返回空字符串）</zh_cn>
 * <zh_tw>遞歸查找指定元素或其DOM樹上層直到根元素出現的第一個id（如果都沒有則返回空字符串）</zh_tw>
 *
 * @param {HTMLElement} element <en_us>HTML element object, start looking for the id attribute upwards</en_us><zh_cn>HTML元素对象，从它开始向上找id属性</zh_cn><zh_tw>HTML元素對象，從它開始向上找id屬性</zh_tw>
 * @return {*}  {string} <en_us>From yourself, find the first element with an id attribute, get its id and return (if none of them are id, return an empty string)</en_us><zh_cn>从自己开始向上寻找带id属性的第一个元素，获取其id并返回（如果都没有id则返回空字符串）</zh_cn><zh_tw>從自己開始向上尋找帶id屬性的第一個元素，獲取其id並返回（如果都沒有id則返回空字符串）</zh_tw>
 */
function getIdByElementAndAncestor(element: HTMLElement): string {
  if (element.hasAttribute('id')) {
    return element.getAttribute('id') as string;
  }

  const parent = element.parentElement;
  return parent ? getIdByElementAndAncestor(parent) : '';
}

/**
 * <en_us>Add a double-click event to the document, start upwards to find the first element with the id attribute, get its id (if there is no id, it returns an empty string), and pass the Edit command and id value through the message</en_us>
 * <zh_cn>对document添加双击事件，从自己开始向上寻找带id属性的第一个元素，获取其id（如果都没有id则返回空字符串），通过消息传递Edit命令及id值</zh_cn>
 * <zh_tw>對document添加雙擊事件，從自己開始向上尋找帶id屬性的第一個元素，獲取其id（如果都沒有id則返回空字符串），通過消息傳遞Edit命令及id值</zh_tw>
 */
document.addEventListener('dblclick', (e: Event) => {
  e.preventDefault();

  const id = getIdByElementAndAncestor(e.target as HTMLElement);
  if (id.length) {
    messageBridge.Message = {
      command: InnerPageCommand.Edit,
      message: JSON.stringify({ id }),
    };
  }
});

/**
 * <en_us>Analyze the "SaveAsPdf" message</en_us>
 * <zh_cn>解析“SaveAsPdf”消息</zh_cn>
 * <zh_tw>解析“SaveAsPdf”消息</zh_tw>
 *
 * @param {string} message <en_us>Message (can be deserialized into an object)</en_us><zh_cn>消息（可反序列化为对象）</zh_cn><zh_tw>消息（可反序列化為對象）</zh_tw>
 */
function parseSaveAsPdfMessage(message: string) {
  const { isLandscape, paperSize, title } = JSON.parse(message);
  saveAsPdf(isLandscape, paperSize, title);
}
