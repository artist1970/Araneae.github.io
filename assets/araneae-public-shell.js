/* Public navigation only. Canonical VNV engines own all shared controls. */
window.KhaemenesClassToolsConfigV1 = Object.freeze({
  id:"araneae-public",
  match:()=>true,
  toggleLabel:"Tools",
  ariaLabel:"Verve N Veda tools",
  tools:[
    {type:"link",label:"Search",sub:"Search ecosystem",href:"https://vervenveda.com/PLERASearch.github.io/"},
    {type:"ecosystem-list",label:"Learning",sub:"Education resources",filter:{category:"education",limit:12}},
    {type:"ecosystem-list",label:"Research",sub:"Research resources",filter:{category:"research",limit:12}},
    {type:"ecosystem-list",label:"Creative",sub:"Art, music and creativity",filter:{category:"creative",limit:12}},
    {type:"link",label:"Calculator",sub:"Scientific calculator",href:"https://vervenveda.github.io/proresource_hub.github.io/Protools/Khaemenes_Scientific_Calculator/"},
    {type:"help",label:"Instructions",sub:"How to use these tools"}
  ],
  help:{
    title:"Verve N Veda Tools",
    paragraphs:[
      "Use these shortcuts to move through approved public learning, research and creative resources from the public Araneae landing page.",
      "Search opens PLERASearch. Learning, Research and Creative are populated from the canonical ecosystem directory.",
      "These tools are navigation only; they do not alter learner records, grades, assessments or account data."
    ]
  }
});

window.VNV_TICKER.autoPopulate({label:"Araneae · Quick Links",max:14});
window.VNV_HEADER.mount({title:"Araneae",subtitle:"Keeper of the Living Web",home:"https://vervenveda.com/"});
window.VNV333Ticker.mount();
