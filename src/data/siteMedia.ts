export type PhotoSpec={src:string;label:string;width:number;height:number;position?:string;location?:string;material?:string};
const slot=(label:string,width=1200,height=900):PhotoSpec=>({src:'',label,width,height});
const names=["10_42_05 PM-1","10_42_07 PM-2","10_42_09 PM-3","10_42_11 PM-4","10_42_13 PM-5","10_42_14 PM-6","10_42_17 PM-7","10_42_18 PM-8","10_42_20 PM-9","10_42_22 PM-10"];
const photo=(n:number,label:string,width=1200,height=900,position='center'):PhotoSpec=>({src:'/images/approved/project-'+n+'.webp',label,width,height,position});
export const originals=names.map(n=>'/images/'+encodeURIComponent('ChatGPT Image Dec 9, 2026, '+n+'.png'));
const extra=(i:number,label:string):PhotoSpec=>({src:'/images/'+encodeURIComponent('ChatGPT Image Dec 9, 2026, '+["10_55_34 PM-1","10_55_36 PM-2","10_55_38 PM-3","10_55_40 PM-4"][i]+'.png'),label,width:1056,height:1408,position:'center'});
export const galleryPhotos=[extra(0,'Ocean-view pool deck'),extra(1,'Residential pool decking'),extra(2,'Architectural terrace and cladding'),extra(3,'Poolside decking and pergola')];
// Internal content placeholders: fill only with confirmed details.
export const projectDetails:Record<string,{location:string;material:string}>={};
const timberDeck:PhotoSpec={src:'/images/'+encodeURIComponent('Warm Modern Deck and Pool Retreat.png'),label:'Installed natural timber decking',width:1248,height:1248};
export const media={
 hero:photo(2,'Coastal deck and pool',2400,1200,'center 65%'),
 heroSlides:[photo(8,'Stepped poolside decking',2400,1200),photo(3,'Wraparound residential deck',2400,1200),photo(10,'Garden pool surround',2400,1200,'center 65%')],
 philosophy:photo(4,'Architectural deck corridor',1600,1000),
 services:{
 'composite-decking':photo(1,'Grey decking in a residential garden',1200,900,'center 80%'),
 'timber-decking':timberDeck,
 'architectural-cladding':photo(9,'Architectural screening detail',1200,900,'left center'),
 'pergolas':photo(6,'Covered outdoor entertainment area',1200,900,'center 35%'),
 'balustrades':photo(5,'Deck and cable balustrade'),
 'architectural-facade-solutions':photo(7,'Contemporary exterior cladding',1200,900,'center 55%'),
 'outdoor-living-solutions':photo(6,'Outdoor living space'),
 },
 projects:[
 ...galleryPhotos.map(spec=>({category:'Residential',title:spec.label,spec})),
 {category:'Residential',title:'Natural timber poolside decking',spec:timberDeck},
 {category:'Residential',title:'Coastal poolside decking',spec:photo(2,'Coastal decking and pool')},
 {category:'Residential',title:'Wraparound decking',spec:photo(3,'Wraparound deck')},
 {category:'Residential',title:'Deck and balustrades',spec:photo(4,'Deck corridor and railings')},
 {category:'Residential',title:'Entrance decking and railing',spec:photo(5,'Entrance deck and cable rail')},
 {category:'Residential',title:'Covered outdoor living',spec:photo(6,'Covered entertainment deck',1200,900,'center 55%')},
 {category:'Residential',title:'Architectural exterior',spec:photo(7,'Exterior cladding',1200,900,'center 55%')},
 {category:'Residential',title:'Raised poolside deck',spec:photo(8,'Raised poolside decking')},
 {category:'Residential',title:'Garden terrace',spec:photo(9,'Garden terrace')},
 {category:'Residential',title:'Garden decking and pool surround',spec:photo(10,'Garden pool surround')},
 {category:'Residential',title:'Residential garden deck',spec:photo(1,'Garden deck',1200,900,'center 80%')},
 ],
 materials:[
 {src:'/images/catalogue/Composite%20Decking/Rockies%20Range/aspen-product.jpg',label:'Rockies Aspen composite decking',width:1200,height:800},
 {src:'/images/catalogue/Composite%20Decking/Apls%20Range/autumnmaple-product.jpg',label:'Alps Autumn Maple composite decking',width:1200,height:800},
 {src:'/images/catalogue/Composite%20Cladding/2d/aspen2d-product.jpg',label:'Aspen cladding profile',width:1200,height:800},
 {src:'/images/catalogue/Composite%20Decking/Andes%20Range/ash-product.jpg',label:'Andes Ash decking',width:1200,height:800}
 ]
};

export const commercialPhotos:PhotoSpec[]=["09_03_09 AM-1","09_03_16 AM-2","09_03_22 AM-3","09_03_28 AM-4","09_03_34 AM-5","09_04_15 AM-6","09_04_22 AM-7","09_04_28 AM-8"].map((name,i)=>({src:'/images/'+encodeURIComponent('ChatGPT Image Dec 10, 2026, '+name+'.png'),label:'Pick n Pay Building — view '+(i+1),width:i===0||i===4||i===6?1056:1408,height:i===0||i===4||i===6?1408:1056}));

commercialPhotos.push(...[["Modern Cantilevered Pergola Construction-6.png","Cantilevered pergola — construction stage"],["Modern Pergola Building Construction Collage-3.png","Pergola and cladding — construction details"],["Modern Pergola Construction Montage-2.png","Commercial pergola — installation details"],["Modern Pergola Construction Site-4.png","Commercial pergola — site progress"],["Modern Pergola Under Construction-1.png","Pergola — construction stage"],["Modern Slatted Facade Under Construction-5.png","Slatted façade — construction stage"]].map(([name,label])=>({src:'/images/'+encodeURIComponent(name),label,width:1648,height:928})));

// ACP application references; project ownership and location not confirmed.
export const acpPhotos:PhotoSpec[]=[['ChatGPT Image Dec 10, 2026, 10_33_39 PM.png','Aluminium composite panel architecture'],['images (2).jpeg','Aluminium composite panel façade detail'],['images (3).jpeg','Aluminium composite panel exterior']].map(([name,label])=>({src:'/images/'+encodeURIComponent(name),label,width:1200,height:900}));
