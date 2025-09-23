/*
 * main.ts
 *
 * Created on Sep 23, 2025 13:15:56
 * Copyright (c) 2025 AnQi of Dishanqian
 *
 * <en_us>Purpose: Calligraphy page (external page) code entrance.
 * Import two different styles of local code files, create corresponding objects, and call related methods</en_us>
 * <zh_cn>用途：书法页（外页）代码入口。导入两种不同风格的局部代码文件，创建相应对象，调用相关方法</zh_cn>
 * <zh_tw>用途：書法頁（外頁）代碼入口。導入兩種不同風格的局部代碼文件，創建相應對象，調用相關方法</zh_tw>
 */
import { EditArea } from './edit-area.ts';
import { bindBuildDelay } from './config-area.ts';

new EditArea();
bindBuildDelay();
