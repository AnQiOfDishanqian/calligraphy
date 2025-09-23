# <en_us>Exhibit</en_us><zh_cn>展示</zh_cn><zh_tw>展示</zh_tw>

https://anqiofdishanqian.github.io/calligraphy/web/

# <en_us>Code Structure</en_us><zh_cn>代码结构</zh_cn><zh_tw>程式碼結構</zh_tw>

https://anqiofdishanqian.github.io/calligraphy/doc/

# <en_us>Calligraphy Tool Instructions</en_us><zh_cn>书法工具说明</zh_cn><zh_tw>書法工具說明</zh_tw>

## <en_us>Fate origin</en_us><zh_cn>缘起</zh_cn><zh_tw>緣起</zh_tw>

<en_us>My lover has been engaged in Chinese calligraphy training in recent years. She likes to write Chinese characters and teaches children to write, and has been working hard to form her own teaching system.
So, I wrote some pages for her scatteredly to help her type and print the corresponding writing paper.
At that time, she was just to solve the problem temporarily, so she used various methods such as excel to assist in generating corresponding svg, html, etc. The interface was not universal and the operation was a bit cumbersome. Recently, she needed to form a complete teaching system, so she took advantage of her birthday to specially optimize this set of codes to provide a more convenient operation method.
According to her previous suggestions, upload github simultaneously and share it with people in need.
</en_us>

<zh_cn>我的爱人近几年一直从事汉字书法培训工作，她喜欢书写汉字、教孩子们写字，并且一直在努力形成她自己的教学体系。所以，之前我零零散散地为她写了一些页面，来帮助她排版、打印相应的书写用纸。当时只是为了临时解决问题，所以使用了 excel 等多种方式来辅助生成相应的 svg、html 等，界面也并不通用，操作有些繁琐，近期她需要形成一整套教学体系，所以借她生日即将来临之际，特意优化这套代码，提供更便捷的操作方式。根据她之前的建议，同步上传 github，分享给需要的人们。</zh_cn>

<zh_tw>我的愛人近幾年一直從事漢字書法培訓工作，她喜歡書寫漢字、教孩子們寫字，並且一直在努力形成她自己的教學體系。
所以，之前我零零散散地為她寫了一些頁面，來幫助她排版、打印相應的書寫用紙。
當時只是為了臨時解決問題，所以使用了 excel 等多種方式來輔助生成相應的 svg、html 等，界面也並不通用，操作有些繁瑣，近期她需要形成一整套教學體系，所以藉她生日即將來臨之際，特意優化這套代碼，提供更便捷的操作方式。
根據她之前的建議，同步上傳 github，分享給需要的人們。
</zh_tw>

## <en_us>Site</en_us><zh_cn>站点</zh_cn><zh_tw>站點</zh_tw>

http://edu.sonya.cc/calligraphy/

<en_us>http://edu.sonya.cc/ is a site that combines various tools for accompanying learning, making small handicrafts and other scattered for children based on the suggestions of my lover.
It took more than half a year at that time, but unfortunately, it was impossible to solve the problem of "if you do not use the backend to generate temporary PDF files and use only the front-end static code, most mobile browsers cannot support the blob protocol and cannot directly connect to the printer for printing". This site is only available to computer browsers.
When changing the computer this year, I didn't notice that the 2FA code must be retained by github two-factor authentication. All the corresponding two github accounts cannot be retrieved. Although they have recorded the corresponding accounts and passwords, and even have the corresponding isa files stored on the computer, they still cannot be retrieved, so I had to apply for a new github account again.
</en_us>

<zh_cn>http://edu.sonya.cc/是之前根据我的爱人的建议，将零零散散为孩子开发的各种陪伴学习、制作小手工等的工具合并成的一个站点。当时耗时大半年，可惜最后由于无法解决“不借助于后端生成临时pdf文件，仅使用前端静态代码时，大部分手机浏览器既无法支持blob协议，又无法直接连接打印机进行打印”的问题，此站点仅限于电脑浏览器可使用。而今年换电脑时，没留意到github双重身份验证必须保留2FA码的规定，相应的两个github账户全部无法找回——虽然都有记录相应的账号、密码，甚至有留存电脑相应的isa文件，仍然无法找回，只好重新申请一个新的github账号。</zh_cn>

<zh_tw>http://edu.sonya.cc/是之前根據我的愛人的建議，將零零散散為孩子開發的各種陪伴學習、製作小手工等的工具合併成的一個站點。
當時耗時大半年，可惜最後由於無法解決“不借助於後端生成臨時 pdf 文件，僅使用前端靜態代碼時，大部分手機瀏覽器既無法支持 blob 協議，又無法直接連接打印機進行打印”的問題，此站點僅限於電腦瀏覽器可使用。
而今年換電腦時，沒留意到 github 雙重身份驗證必須保留 2FA 碼的規定，相應的兩個 github 賬戶全部無法找回——雖然都有記錄相應的賬號、密碼，甚至有留存電腦相應的 isa 文件，仍然無法找回，只好重新申請一個新的 github 賬號。
</zh_tw>

## <en_us>Function</en_us><zh_cn>功能</zh_cn><zh_tw>功能</zh_tw>

<en_us>The interface and functions are actually quite simple.
In addition to the top row, the interface is divided into three major areas: the preview area (iframe subpage, sending and receiving messages with the outer page through the two-way postMessage mechanism, passing commands and parameters), the right editing area, and the overall configuration area, where some of the functions of the latter two overlap and are updated simultaneously.
Select the type and set the number of lines and pages of the character color, inner and outer border color, the length of the field grid, half page (if divided into left and right pages), or the full page (not divided into left and right pages).
If it is with title, name, seat number and date, you can further set the corresponding parameters.
Double-click the title, name, seat number, date or grid in the preview area to modify the corresponding parameters in the edit area.
If you double-click the grid, you can also select 1:1 to fill the corresponding grid, or copy (put the image base64 string into the clipboard), paste (paste the image base64 string in the clipboard into the specified grid), clear (clear the pictures in the currently specified format) - double-click the grid or use the editing area to switch grids.
If you divide the left and right pages, when using the editing area, please pay attention to whether it is on the left or on the right to avoid misoperation.
At the bottom of the screen, there are also four functions: printing (directly calling the window.print() method in the preview iframe), exporting pdf (please note that the browser settings allow downloading or manual release), exporting the current configuration, and importing the old configuration.
</en_us>

<zh_cn>界面与功能其实都挺简单的。
除了顶行外，界面分三大区域：预览区（iframe 子页面，通过双向 postMessage 机制与外层页面收发消息，传递命令及参数）、右侧编辑区、整体配置区，其中后两者部分功能重叠且同步更新。
选择类型，设置字色、内外边框颜色、田字格边长、半页（如果分左右页）或全页（不分左右页）的行数与页数。
如果是带标题、姓名、座号与日期的，还可进一步设置相应参数。
双击预览区域中的标题、姓名、座号、日期或格子，可在编辑区修改相应的参数。
如果双击格子，还可以选择 1:1 的图片填充到相应格子中，或复制（将图片 base64 字符串放到剪贴板中）、粘贴（将剪贴板中的图片 base64 字符串粘贴到指定格子中）、清除（清除当前指定的格式的图片）——双击格子或使用编辑区切换格子都可以。
如果分左右页，使用编辑区时，请注意选择是左侧的，还是右侧的，以避免误操作。
屏幕最下方，还提供了打印（直接调用预览 iframe 中的 window.print()方法）、导出 pdf（请注意浏览器设置允许下载或手动放行）、导出当前配置、导入旧的配置这四项功能。</zh_cn>

<zh_tw>界面與功能其實都挺簡單的。
除了頂行外，界面分三大區域：預覽區（iframe 子頁面，通過雙向 postMessage 機制與外層頁面收發消息，傳遞命令及參數）、右側編輯區、整體配置區，其中後兩者部分功能重疊且同步更新。
選擇類型，設置字色、內外邊框顏色、田字格邊長、半頁（如果分左右頁）或全頁（不分左右頁）的行數與頁數。
如果是帶標題、姓名、座號與日期的，還可進一步設置相應參數。
雙擊預覽區域中的標題、姓名、座號、日期或格子，可在編輯區修改相應的參數。
如果雙擊格子，還可以選擇 1:1 的圖片填充到相應格子中，或複制（將圖片 base64 字符串放到剪貼板中）、粘貼（將剪貼板中的圖片 base64 字符串粘貼到指定格子中）、清除（清除當前指定的格式的圖片）——雙擊格子或使用編輯區切換格子都可以。
如果分左右頁，使用編輯區時，請注意選擇是左側的，還是右側的，以避免誤操作。
屏幕最下方，還提供了打印（直接調用預覽 iframe 中的 window.print()方法）、導出 pdf（請注意瀏覽器設置允許下載或手動放行）、導出當前配置、導入舊的配置這四項功能。
</zh_tw>
