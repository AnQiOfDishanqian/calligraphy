# Calligraphy Tool Instructions

## Fate origin

My lover has been engaged in Chinese calligraphy training in recent years. She likes to write Chinese characters and teaches children to write, and has been working hard to form her own teaching system.
So, I wrote some pages for her scatteredly to help her type and print the corresponding writing paper.
At that time, she was just to solve the problem temporarily, so she used various methods such as excel to assist in generating corresponding svg, html, etc. The interface was not universal and the operation was a bit cumbersome. Recently, she needed to form a complete teaching system, so she took advantage of her birthday to specially optimize this set of codes to provide a more convenient operation method.
According to her previous suggestions, upload github simultaneously and share it with people in need.

## Api

https://anqiofdishanqian.github.io/calligraphy_doc/

## Site

http://edu.sonya.cc/calligraphy/

http://edu.sonya.cc/ is a site that combines various tools for accompanying learning, making small handicrafts and other scattered for children based on the suggestions of my lover.
It took more than half a year at that time, but unfortunately, it was impossible to solve the problem of "if you do not use the backend to generate temporary PDF files and use only the front-end static code, most mobile browsers cannot support the blob protocol and cannot directly connect to the printer for printing". This site is only available to computer browsers.
When changing the computer this year, I didn't notice that the 2FA code must be retained by github two-factor authentication. All the corresponding two github accounts cannot be retrieved. Although they have recorded the corresponding accounts and passwords, and even have the corresponding isa files stored on the computer, they still cannot be retrieved, so I had to apply for a new github account again.

## Function

The interface and functions are actually quite simple.
In addition to the top row, the interface is divided into three major areas: the preview area (iframe subpage, sending and receiving messages with the outer page through the two-way postMessage mechanism, passing commands and parameters), the right editing area, and the overall configuration area, where some of the functions of the latter two overlap and are updated simultaneously.
Select the type and set the number of lines and pages of the character color, inner and outer border color, the length of the field grid, half page (if divided into left and right pages), or the full page (not divided into left and right pages).
If it is with title, name, seat number and date, you can further set the corresponding parameters.
Double-click the title, name, seat number, date or grid in the preview area to modify the corresponding parameters in the edit area.
If you double-click the grid, you can also select 1:1 to fill the corresponding grid, or copy (put the image base64 string into the clipboard), paste (paste the image base64 string in the clipboard into the specified grid), clear (clear the pictures in the currently specified format) - double-click the grid or use the editing area to switch grids.
If you divide the left and right pages, when using the editing area, please pay attention to whether it is on the left or on the right to avoid misoperation.
At the bottom of the screen, there are also four functions: printing (directly calling the window.print() method in the preview iframe), exporting pdf (please note that the browser settings allow downloading or manual release), exporting the current configuration, and importing the old configuration.
