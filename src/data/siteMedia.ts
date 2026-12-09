// Replace the empty src values with approved real photo paths in public/images.
export type PhotoSpec={src:string;label:string;width:number;height:number;position?:string};
const slot=(label:string,width=1200,height=900):PhotoSpec=>({src:'',label,width,height,position:'center'});
export const media={
 hero:slot('Luxury deck, pool and architectural setting',2400,1200),
 heroSlides:[slot('Second approved outdoor installation',2400,1200),slot('Third approved architectural installation',2400,1200)],
 philosophy:slot('Architectural installation detail',1600,1000),
 services:{
 'composite-decking':slot('Composite decking installation'),
 'timber-decking':slot('Natural timber decking installation'),
 'architectural-cladding':slot('Architectural cladding installation'),
 'pergolas':slot('Pergola installation'),
 'balustrades':slot('Balustrade installation'),
 'architectural-facade-solutions':slot('Architectural façade installation'),
 'outdoor-living-solutions':slot('Outdoor living installation'),
 },
 projects:[slot('Approved residential project'),slot('Approved commercial project'),slot('Approved hospitality project')],
 materials:[slot('Composite decking samples',1200,800),slot('Natural timber samples',1200,800),slot('Cladding finishes',1200,800),slot('Decking profiles',1200,800)]
};
