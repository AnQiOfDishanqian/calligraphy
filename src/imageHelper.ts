/*
 * imageHelper.ts
 *
 * Created on Sep 23, 2025 13:29:03
 * Copyright (c) 2025 AnQi of Dishanqian
 *
 * <en_us>Purpose: Picture upload assistant</en_us>
 * <zh_cn>用途：图片上传助手</zh_cn>
 * <zh_tw>用途：圖片上傳助手</zh_tw>
 */

/** @type {Array<string>} <en_us>The type of image that can be "uploaded"</en_us><zh_cn>可“上传”的图片类型</zh_cn><zh_tw>可“上傳”的圖片類型</zh_tw>*/
const inputFileAcceptFileType = ['image/png', 'image/jpeg', 'image/gif', 'image/jpg'];

/**
 * <en_us>Binding image upload event: Associate the "upload successfully" event of the corresponding element's picture to the relevant event handler.
 When uploading, the image type and size will be limited</en_us>
 * <zh_cn>绑定图片上传事件：将相应元素的图片“上传成功”事件关联到相关事件处理程序。上传时，将限制图片类型、尺寸</zh_cn>
 * <zh_tw>綁定圖片上傳事件：將相應元素的圖片“上傳成功”事件關聯到相關事件處理程序。上傳時，將限製圖片類型、尺寸</zh_tw>
 *
 * @export
 * @param {HTMLInputElement} inputElement <en_us>input element (type file) is used for virtual uploading, so that the user-specified image is transferred to base64 and then passed back to the caller</en_us><zh_cn>input元素（type为file），用于虚拟上传，以便将用户指定的图片转base64后回传给调用方</zh_cn><zh_tw>input元素（type為file），用於虛擬上傳，以便將用戶指定的圖片轉base64後回傳給調用方</zh_tw>
 * @param {(base64: string) => void} callback <en_us>Callback function, pass the base64 string obtained by the virtual upload control when opening the local image to the caller</en_us><zh_cn>回调函数，将图片虚拟上传控件在打开本地图片时得到的base64字符串，回传给调用方</zh_cn><zh_tw>回調函數，將圖片虛擬上傳控件在打開本地圖片時得到的base64字符串，回傳給調用方</zh_tw>
 */
export function bindUploadImageElement(inputElement: HTMLInputElement, callback: (base64: string) => void): void {
  if (!inputElement || !callback) {
    console.error("The inputElement or callback couldn't be null.");
    return;
  }

  inputElement.setAttribute('accept', inputFileAcceptFileType.join(','));
  inputElement.addEventListener('change', (e: Event) => {
    e.preventDefault();

    const file = (inputElement as unknown as { files: Array<{ type: string; size: number }> }).files[0];
    if (!inputFileAcceptFileType.includes(file.type)) {
      alert('Please upload a right image, such as '.concat(inputFileAcceptFileType.map((name) => name.replace('image/', '*.')).join(', '), '.'));
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert('Please choose an image whose size is less than or equal to 2M.');
      return;
    }
    if (typeof FileReader === 'function') {
      const reader = new FileReader();
      reader.readAsDataURL(file as unknown as Blob);
      reader.onload = (event: Event) => {
        const base64 = (event.target as unknown as { result: string }).result;

        callback(base64);
      };
    } else {
      alert("Sorry, your navigator doesn't support FileReader()!");
    }
  });
}
