(function(){
function open(btn){
 var box=document.querySelector(".project-lightbox");
 if(!box){box=document.createElement("div");box.className="project-lightbox";box.setAttribute("role","dialog");box.setAttribute("aria-modal","true");
 box.innerHTML='<button class="project-lightbox__close" aria-label="Close image">&times;</button><img alt=""><div class="project-lightbox__caption"></div>';
 document.body.appendChild(box);
 box.querySelector(".project-lightbox__close").addEventListener("click",close);
 box.addEventListener("click",function(e){if(e.target===box)close()});
 document.addEventListener("keydown",function(e){if(e.key==="Escape")close()});}
 var img=box.querySelector("img");img.src=btn.dataset.full;img.alt=btn.dataset.alt||"";
 box.querySelector(".project-lightbox__caption").textContent=btn.dataset.caption||"";
 box.hidden=false;box.querySelector(".project-lightbox__close").focus();
}
function close(){var b=document.querySelector(".project-lightbox");if(b)b.hidden=true}
document.addEventListener("click",function(e){var b=e.target.closest(".project-preview");if(b)open(b)});
})();
