'use strict';
const thumbs = document.getElementById('thumbs');
const largeImg = document.getElementById('largeImg');
thumbs.addEventListener('click', (e)=>{
    const link = e.target.closest('a');
    if (!link) return;
    e.preventDefault();
    const newSrc = link.getAttribute('href');
    largeImg.setAttribute('src', newSrc);
});

//# sourceMappingURL=js_gallery_DOM-1.f75de5e1.js.map
