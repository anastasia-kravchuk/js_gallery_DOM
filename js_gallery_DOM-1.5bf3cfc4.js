"use strict";var thumbs=document.getElementById("thumbs"),largeImg=document.getElementById("largeImg");thumbs.addEventListener("click",function(t){var e=t.target.closest("a");if(e){t.preventDefault();var r=e.getAttribute("href");largeImg.setAttribute("src",r)}});
//# sourceMappingURL=js_gallery_DOM-1.5bf3cfc4.js.map
