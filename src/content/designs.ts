export const designs = [
 {name:'Corporate Trust', summary:'An open, structured introduction to Jandran, with clear routes into company and service information.', audience:'Corporate introductions', feature:'Structured grid', colours:['#172b49','#f9c73d','#ffffff']},
 {name:'Premium Energy', summary:'A cinematic brand story built around evening light, sweeping photographs and a restrained gold palette.', audience:'Brand presentation', feature:'Cinematic storytelling', colours:['#131e31','#c8a050','#faf6ec']},
 {name:'Energy Forward', summary:'An asymmetric, editorial journey through the people and decisions behind a future fuel stop.', audience:'Exploration on mobile', feature:'Interactive chapters', colours:['#f7c63a','#182b41','#f7f6ef']},
 {name:'Industrial Excellence', summary:'An operations-led company profile with clear paths into the service catalogue, site planning and HSE.', audience:'Commercial partners', feature:'Operations index', colours:['#20344a','#edac33','#f3f3ed']},
 {name:'Global Standard', summary:'An editorial company publication that gives the corporate story, values and imagery room to breathe.', audience:'Management and investors', feature:'Editorial features', colours:['#13263d','#b99756','#f6f2e9']},
 {name:'Connected Fuel Network', summary:'A driver-first experience organised around station discovery, example facilities and practical travel information.', audience:'Motorists and fleet operators', feature:'Station directory', colours:['#18354a','#f7c83d','#eef5f4']}
] as const;
export const pages = {'about':'About us','values':'Vision, mission and core values','products-services':'Products and services','fuel-stations':'Fuel stations and retail network','hse':'Health, safety and environment','opportunities':'Business and dealership opportunities','gallery':'Illustrative gallery','careers':'Careers','contact':'Contact us','privacy':'Privacy policy'} as const;
export const conceptPath=(id:number)=>'/concept-'+String(id).padStart(2,'0');
