/*
 * calligraphyOuterMessage.ts
 *
 * Created on Sep 23, 2025 14:27:18
 * Copyright (c) 2025 AnQi of Dishanqian
 *
 * <en_us>Purpose: Processing the outer page messages of calligraphy tools</en_us>
 * <zh_cn>用途：处理书法工具外层页面消息</zh_cn>
 * <zh_tw>用途：處理書法工具外層頁面消息</zh_tw>
 */

import { InnerPageCommand, type Message, MessageBridge } from './messageBridge';

/** @type {Window}
 * <en_us>Interactive window, here is the window object of the iframe subpage</en_us>
 * <zh_cn>交互窗口，这里是iframe子页面的window对象</zh_cn>
 * <zh_tw>交互窗口，這裡是iframe子頁面的window對象</zh_tw>
 */
export const interactionWindow = (document.getElementById('iframe-preview') as HTMLIFrameElement).contentWindow as Window;

/** @type {MessageBridge}
 * <en_us>Message bridge, please refer to the InnerPageCommand enumeration for specific list</en_us>
 * <zh_cn>消息桥，具体清单请参考InnerPageCommand枚举</zh_cn>
 * <zh_tw>消息橋，具體清單請參考InnerPageCommand枚舉</zh_tw>
 */
export const messageBridge = new MessageBridge(interactionWindow, (event: Event) => {
  const data = (event as MessageEvent).data;
  if (typeof data === 'undefined') {
    return;
  }
  // data, origin, source
  const { command, message } = (typeof data === 'object' ? data : JSON.parse(data)) as Message;

  switch (command) {
    case InnerPageCommand.Edit:
      parseEditMessage(message);
      break;
    default:
      break;
  }
});

/**
 * <en_us>"Edit" message processing event array (called by parseEditMessage(message: string) in sequence)</en_us>
 * <zh_cn>“Edit”消息处理事件数组（由parseEditMessage(message: string)依次调用）</zh_cn>
 * <zh_tw>“Edit”消息處理事件數組（由parseEditMessage(message: string)依次調用）</zh_tw>
 */
export const parseEditMessageEventArray: Array<(id: string) => void> = [];

/**
 * <en_us>Parse "Edit" message</en_us>
 * <zh_cn>解析“Edit”消息</zh_cn>
 * <zh_tw>解析“Edit”消息</zh_tw>
 *
 * @param {string} message <en_us>Message (can be deserialized into an object)</en_us><zh_cn>消息（可反序列化为对象）</zh_cn><zh_tw>消息（可反序列化為對象）</zh_tw>
 */
function parseEditMessage(message: string) {
  const { id } = JSON.parse(message) as { id: string };
  messageBridge.Id = id;

  parseEditMessageEventArray.forEach((fn) => {
    fn(id);
  });
}
