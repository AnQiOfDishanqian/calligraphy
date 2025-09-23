/*
 * messageBridge.ts
 *
 * Created on Sep 23, 2025 11:07:03
 * Copyright (c) 2025 AnQi of Dishanqian
 *
 * <en_us>Purpose: Provide a message mechanism to support local htm files to pass messages across iframes</en_us>
 * <zh_cn>用途：提供消息机制，支持本地htm文件跨iframe传递消息</zh_cn>
 * <zh_tw>用途：提供消息機制，支持本地htm文件跨iframe傳遞消息</zh_tw>
 */

/**
 * <en_us>Message type, command represents a command, and message is its parameter (it needs to be serialized when passed, and deserialized when received)</en_us>
 * <zh_cn>消息类型，command表示命令，message为其参数（传递时需序列化，接收时需反序列化）</zh_cn>
 * <zh_tw>消息類型，command表示命令，message為其參數（傳遞時需序列化，接收時需反序列化）</zh_tw>
 */
export type Message = {
  command: string;
  message: string;
};

/**
 * <en_us>Message bridge, when constructed, the associated interactive window object is passed into the function of receiving messages in this window, send a message to the associated interactive window through the read-only attribute Message (not retained), and record the element id being edited by reading and writing attribute Id</en_us>
 * <zh_cn>消息桥，构造时传入关联的交互窗口对象与本窗口接收消息的函数，通过只读属性Message向关联交互窗口发送消息（不保留），通过读写属性Id记录正在编辑的元素id</zh_cn>
 * <zh_tw>消息橋，構造時傳入關聯的交互窗口對象與本窗口接收消息的函數，通過只讀屬性Message向關聯交互窗口發送消息（不保留），通過讀寫屬性Id記錄正在編輯的元素id</zh_tw>
 *
 * @export
 * @class MessageBridge <en_us>Message Bridge</en_us><zh_cn>消息桥</zh_cn><zh_tw>消息橋</zh_tw>
 */
export class MessageBridge {
  // https://stackoverflow.com/questions/79441290/eslint-rule-to-warn-on-typescripts-erasablesyntaxonly-flag

  /**
   * <en_us>Constructor, used to create MessageBridge instance</en_us>
   * <zh_cn>构造函数，用于创建MessageBridge实例</zh_cn>
   * <zh_tw>構造函數，用於創建MessageBridge實例</zh_tw>
   *
   * @param {Window} interactionWindow <en_us>Associated interactive window</en_us><zh_cn>关联的交互窗口</zh_cn><zh_tw>關聯的交互窗口</zh_tw>
   * @param {(event: Event) => void} receiveMessage <en_us>This window receives the incoming message event handling function</en_us><zh_cn>本窗口接收所传入的消息事件处理函数</zh_cn><zh_tw>本窗口接收所傳入的消息事件處理函數</zh_tw>
   * @memberof MessageBridge
   */
  constructor(public interactionWindow: Window, public receiveMessage: (event: Event) => void) {
    // interactionWindow.addEventListener('message', receiveMessage);
    window.addEventListener('message', receiveMessage);
  }

  /**
   * <en_us>Set attribute: message.
 Pass messages to the interactive window when set.
 </en_us>
   * <zh_cn>设置属性：消息。设置时向交互窗口传递消息。</zh_cn>
   * <zh_tw>設置屬性：消息。
設置時向交互窗口傳遞消息。
 </zh_tw>
   *
   * @memberof MessageBridge
   * @param {Message} message <en_us>Message object to be passed to the interactive window</en_us><zh_cn>要向交互窗口传递的消息对象</zh_cn><zh_tw>要向交互窗口傳遞的消息對象</zh_tw>
   */
  public set Message(message: Message) {
    this.interactionWindow?.postMessage(JSON.stringify(message));
  }

  /**
   * <en_us>Private variable: element id being edited</en_us>
   * <zh_cn>私有变量：正在编辑的元素id</zh_cn>
   * <zh_tw>私有變量：正在編輯的元素id</zh_tw>
   *
   * @private
   * @type {string} <en_us>Element id being edited</en_us><zh_cn>正在编辑的元素id</zh_cn><zh_tw>正在編輯的元素id</zh_tw>
   * @memberof MessageBridge
   */
  private id: string = '';
  /**
   * <en_us>Set properties</en_us>
   * <zh_cn>设置属性</zh_cn>
   * <zh_tw>設置屬性</zh_tw>
   *
   * @memberof MessageBridge
   * @type {string} id <en_us>Element id being edited</en_us><zh_cn>正在编辑的元素id</zh_cn><zh_tw>正在編輯的元素id</zh_tw>
   */
  public set Id(id: string) {
    this.id = id;
  }

  /**
   * <en_us>Get the element id being edited</en_us>
   * <zh_cn>获取正在编辑的元素id</zh_cn>
   * <zh_tw>獲取正在編輯的元素id</zh_tw>
   *
   * @return {string} <en_us>Element id being edited</en_us><zh_cn>正在编辑的元素id</zh_cn><zh_tw>正在編輯的元素id</zh_tw>
   * @memberof MessageBridge
   */
  public get Id(): string {
    return this.id;
  }
}

/**
 * <en_us>Enumeration: Message command name passed from the inside to the outside</en_us>
 * <zh_cn>枚举：从内向外传递的消息命令名</zh_cn>
 * <zh_tw>枚舉：從內向外傳遞的消息命令名</zh_tw>
 *
 * @export
 * @enum {number} <en_us>Message command name passed from inside to outside</en_us><zh_cn>从内向外传递的消息命令名</zh_cn><zh_tw>從內向外傳遞的消息命令名</zh_tw>
 */
export enum InnerPageCommand {
  /**
   * <en_us>Message command name: Edit</en_us>
   * <zh_cn>消息命令名：编辑</zh_cn>
   * <zh_tw>消息命令名：編輯</zh_tw>
   *
   * const { id } = JSON.parse(message) as { id: string };
   */
  Edit = 'edit',
}

/**
 * <en_us>Enum: Message command name passed from outside to inside</en_us>
 * <zh_cn>枚举：从外向内传递的消息命令名</zh_cn>
 * <zh_tw>枚舉：從外向內傳遞的消息命令名</zh_tw>
 *
 * @export
 * @enum {number} <en_us>Message command name passed from outside to inside</en_us><zh_cn>从外向内传递的消息命令名</zh_cn><zh_tw>從外向內傳遞的消息命令名</zh_tw>
 */
export enum OuterPageCommand {
  /**
   * <en_us>Message command name: Generate real-time report</en_us>
   * <zh_cn>消息命令名：生成实时报表</zh_cn>
   * <zh_tw>消息命令名：生成實時報表</zh_tw>
   *
   * const {  } = JSON.parse(message);
   */
  Build = 'build',

  /**
   * <en_us>Message command name: Change element</en_us>
   * <zh_cn>消息命令名：更改元素</zh_cn>
   * <zh_tw>消息命令名：更改元素</zh_tw>
   *
   * const { id, data } = JSON.parse(message) as { id: string; data: PageAny };
   */
  ChangeElement = 'changeElement',

  /**
   * <en_us>Message command name: stored as pdf (this function depends on browser support for the blob protocol)</en_us>
   * <zh_cn>消息命令名：存储为pdf（本功能依赖于浏览器对blob协议的支持）</zh_cn>
   * <zh_tw>消息命令名：存儲為pdf（本功能依賴於瀏覽器對blob協議的支持）</zh_tw>
   *
   * const {  } = JSON.parse(message);
   */
  SaveAsPdf = 'save as pdf',
}
