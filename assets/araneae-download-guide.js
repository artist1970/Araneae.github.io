/* Public release guide only; no download, scan, network request or system action. */
(()=>{"use strict";
  const open=document.getElementById("araneae-download-open");
  const dialog=document.getElementById("araneae-download-guide");
  const close=document.getElementById("araneae-download-close");
  if(!open||!dialog||!close||typeof dialog.showModal!=="function")return;
  open.addEventListener("click",()=>{if(!dialog.open)dialog.showModal()});
  close.addEventListener("click",()=>dialog.close());
  dialog.addEventListener("close",()=>open.focus());
  open.hidden=false;
})();
