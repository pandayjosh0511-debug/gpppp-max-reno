export type PhotoSpec={src:string;label:string;width:number;height:number;position?:string};
const slot=(label:string,width=1200,height=900):PhotoSpec=>({src:'',label,width,height});
const names=["10_42_05 PM-1","10_42_07 PM-2","10_42_09 PM-3","10_42_11 PM-4","10_42_13 PM-5","10_42_14 PM-6","10_42_17 PM-7","10_42_18 PM-8","10_42_20 PM-9","10_42_22 PM-10"];
const photo=(n:number,label:string,width=1200,height=900,position='center'):PhotoSpec=>({src:'/images/approved/project-'+n+'.webp',label,width,height,position});
export const originals=names.map(n=>'/images/'+encodeURIComponent('ChatGPT Image Dec 9, 2026, '+n+'.png'));
const extra=(i:number,label:string):PhotoSpec=>({src:'/images/'+encodeURIComponent('ChatGPT Image Dec 9, 2026, '+["10_55_34 PM-1","10_55_36 PM-2","10_55_38 PM-3","10_55_40 PM-4"][i]+'.png'),label,width:1056,height:1408,position:'center'});
export const galleryPhotos=[extra(0,'Ocean-view pool deck'),extra(1,'Residential pool decking'),extra(2,'Architectural terrace and cladding'),extra(3,'Poolside decking and pergola')];
export const media={
 hero:photo(2,'Coastal deck and pool — AI-enhanced project photograph',2400,1200,'center 65%'),
 heroSlides:[photo(8,'Stepped poolside decking — AI-enhanced project photograph',2400,1200),photo(3,'Wraparound residential deck — AI-enhanced project photograph',2400,1200),photo(10,'Garden pool surround — AI-enhanced project photograph',2400,1200,'center 65%')],
 philosophy:photo(4,'Architectural deck corridor — AI-enhanced photograph',1600,1000),
 services:{
 'composite-decking':photo(1,'Grey decking in a residential garden — AI-enhanced photograph',1200,900,'center 80%'),
 'timber-decking':{src:"/images/catalogue/timber/balau-decking.jpeg",label:'Balau timber product photograph',width:1200,height:900,position:'center'},
 'architectural-cladding':photo(9,'Architectural screening detail — AI-enhanced photograph',1200,900,'left center'),
 'pergolas':photo(6,'Covered outdoor entertainment area — AI-enhanced photograph',1200,900,'center 35%'),
 'balustrades':photo(5,'Deck and cable balustrade — AI-enhanced photograph'),
 'architectural-facade-solutions':photo(7,'Contemporary exterior cladding — AI-enhanced photograph',1200,900,'center 55%'),
 'outdoor-living-solutions':photo(6,'Outdoor living space — AI-enhanced photograph'),
 },
 projects:[
 {category:'Residential',title:'Coastal poolside decking',spec:photo(2,'Coastal decking and pool — AI-enhanced photograph')},
 {category:'Residential',title:'Wraparound decking',spec:photo(3,'Wraparound deck — AI-enhanced photograph')},
 {category:'Residential',title:'Deck and balustrades',spec:photo(4,'Deck corridor and railings — AI-enhanced photograph')},
 {category:'Residential',title:'Entrance decking and railing',spec:photo(5,'Entrance deck and cable rail — AI-enhanced photograph')},
 {category:'Residential',title:'Covered outdoor living',spec:photo(6,'Covered entertainment deck — AI-enhanced photograph',1200,900,'center 55%')},
 {category:'Residential',title:'Architectural exterior',spec:photo(7,'Exterior cladding — AI-enhanced photograph',1200,900,'center 55%')},
 {category:'Residential',title:'Raised poolside deck',spec:photo(8,'Raised poolside decking — AI-enhanced photograph')},
 {category:'Residential',title:'Garden terrace',spec:photo(9,'Garden terrace — AI-enhanced photograph')},
 {category:'Residential',title:'Garden decking and pool surround',spec:photo(10,'Garden pool surround — AI-enhanced photograph')},
 {category:'Residential',title:'Residential garden deck',spec:photo(1,'Garden deck — AI-enhanced photograph',1200,900,'center 80%')},
 ],
 materials:[
 {src:'/images/catalogue/Composite%20Decking/Rockies%20Range/aspen-product.jpg',label:'Rockies Aspen composite decking',width:1200,height:800},
 {src:'/images/catalogue/Composite%20Decking/Apls%20Range/autumnmaple-product.jpg',label:'Alps Autumn Maple composite decking',width:1200,height:800},
 {src:'/images/catalogue/Composite%20Cladding/2d/aspen2d-product.jpg',label:'Aspen cladding profile',width:1200,height:800},
 {src:'/images/catalogue/Composite%20Decking/Andes%20Range/ash-product.jpg',label:'Andes Ash decking',width:1200,height:800}
 ]
};
