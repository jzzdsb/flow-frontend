export function downloadBlobFile(blob, fileName) {
  if (window.navigator.msSaveBlob) {
    let blobObj = new Blob([blob])
    window.navigator.msSaveBlob(blobObj, fileName)
  } else {
    let reader = new FileReader()
    reader.readAsDataURL(blob)
    reader.onload = function (e) {
      let a = document.createElement('a')
      a.href = e.target.result
      a.download = fileName
      let evt = document.createEvent('MouseEvents')
      evt.initEvent('click', true, true)
      a.dispatchEvent(evt)
    }
  }
}
