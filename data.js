/* ===== Divya Residential Builder : yahan se sab kuch badal sakte hain ===== */
const CONFIG = {
  name: 'Divya Residential Builder',
  adviser: 'Anil Kumar Swami',
  role: 'Real Estate Adviser',
  years: 10,                        // experience (saal)
  photo: '',                        // adviser ki photo: img folder me daalkar naam likhein, jaise 'anil'
  phone: '8875782797',              // call, SMS
  whatsapp: '918875782797',         // 91 + number
  area: 'Vaishali Nagar, Jaipur',
  address: 'Vaishali Nagar, Jaipur, Rajasthan 302021',
  email: '',                        // khali ho to nahi dikhega
  rera: '',                         // RERA number yahan likhein, footer me aa jayega
  demo: true                        // asli listing daalne ke baad false karein
};

const TYPES = {
  flats:      {one:'Flat',       many:'Flats',       icon:'building-2', img:'flat1',  banner:'s-flat'},
  villas:     {one:'Villa',      many:'Villas',      icon:'house',      img:'villa1', banner:'s-villa'},
  plots:      {one:'Plot',       many:'Plots',       icon:'land-plot',  img:'land4',   banner:'hero2'},
  land:       {one:'Land',       many:'Land',        icon:'map',        img:'land2',  banner:'land3'},
  bungalows:  {one:'Bungalow',   many:'Bungalows',   icon:'warehouse',  img:'villa3',  banner:'villa2'},
  farmhouses: {one:'Farmhouse',  many:'Farmhouses',  icon:'trees',      img:'farm1',  banner:'farm1'},
  commercial: {one:'Commercial', many:'Commercial',  icon:'store',      img:'bazaar',   banner:'bazaar'}
};

/* photo ke naam ke aage ~ lagane se wahi photo ulti (mirror) dikhti hai
   rate = rupees per sq ft. rate:0 likhne par "Price on Call" dikhega */
const PROPS = [
  {id:101,type:'flats',title:'3 BHK Flat',loc:'Vaishali Nagar',area:1450,rate:6300,bed:3,bath:3,face:'East',status:'Ready to Move',img:['flat1','living','kitchen','bed'],hot:1},
  {id:102,type:'flats',title:'2 BHK Flat',loc:'Gandhi Path',area:1050,rate:4550,bed:2,bath:2,face:'North',status:'Ready to Move',img:['flat4','bed2','kitchen2','balcony']},
  {id:103,type:'flats',title:'3 BHK Flat',loc:'Amrapali Circle',area:1650,rate:7030,bed:3,bath:3,face:'West',status:'New Booking',img:['s-flat','living','bed','bath']},
  {id:104,type:'flats',title:'4 BHK Flat',loc:'Vaishali Nagar',area:2250,rate:6500,bed:4,bath:4,face:'East',status:'New Booking',img:['flat2','terrace','living','kitchen']},
  {id:105,type:'flats',title:'2 BHK Flat',loc:'Sirsi Road',area:980,rate:4250,bed:2,bath:2,face:'South',status:'Ready to Move',img:['~flat1','bed2','kitchen2','balcony']},
  {id:201,type:'villas',title:'4 BHK Villa',loc:'Vaishali Nagar',area:3000,rate:9000,bed:4,bath:5,face:'East',status:'Ready to Move',img:['villa1','living','kitchen','bed','terrace','bath'],hot:1},
  {id:202,type:'villas',title:'3 BHK Villa',loc:'Vardhman Nagar',area:1750,rate:7200,bed:3,bath:3,face:'North',status:'Ready to Move',img:['villa4','living','bed','kitchen'],hot:1},
  {id:203,type:'villas',title:'4 BHK Villa',loc:'Amrapali Circle',area:2400,rate:7090,bed:4,bath:4,face:'West',status:'New Booking',img:['villa3','living','kitchen','terrace']},
  {id:204,type:'villas',title:'5 BHK Villa',loc:'Nemi Nagar',area:5000,rate:5500,bed:5,bath:6,face:'East',status:'Ready to Move',img:['villa2','terrace','living','bed','bath']},
  {id:301,type:'bungalows',title:'4 BHK Bungalow',loc:'Vaishali Nagar',area:3600,rate:9000,bed:4,bath:5,face:'North',status:'Ready to Move',img:['~villa1','living','kitchen','bed','terrace'],hot:1},
  {id:302,type:'bungalows',title:'5 BHK Bungalow',loc:'Nirman Nagar',area:4200,rate:7450,bed:5,bath:5,face:'East',status:'Ready to Move',img:['~villa4','terrace','living','bed','bath']},
  {id:303,type:'bungalows',title:'3 BHK Bungalow',loc:'Ajmer Road',area:2000,rate:5000,bed:3,bath:3,face:'West',status:'New Booking',img:['~villa3','living','kitchen','bed']},
  {id:401,type:'plots',title:'200 Gaj Plot',loc:'Vaishali Nagar',area:1800,rate:6300,w:30,d:60,road:40,face:'East',status:'Residential',img:['land2','land1'],hot:1},
  {id:402,type:'plots',title:'100 Gaj Plot',loc:'Sirsi Road',area:900,rate:3650,w:20,d:45,road:30,face:'North',status:'Residential',img:['land4','land1']},
  {id:403,type:'plots',title:'300 Gaj Plot',loc:'Vaishali Nagar',area:2700,rate:6300,w:45,d:60,road:60,face:'West',status:'Corner',img:['~land2','land3']},
  {id:404,type:'plots',title:'150 Gaj Plot',loc:'Ajmer Road',area:1350,rate:4300,w:30,d:45,road:40,face:'East',status:'Residential',img:['land1','land2']},
  {id:405,type:'plots',title:'500 Gaj Plot',loc:'Mahapura',area:4500,rate:5500,w:50,d:90,road:80,face:'North',status:'Residential',img:['~land1','land3']},
  {id:501,type:'land',title:'1 Bigha Land',loc:'Sirsi Road',area:27225,rate:0,face:'East',status:'Farm Land',img:['land3','land2'],hot:1},
  {id:502,type:'land',title:'2 Bigha Land',loc:'Ajmer Road',area:54450,rate:0,face:'North',status:'Farm Land',img:['~land3','land1']},
  {id:503,type:'land',title:'1000 Gaj Land',loc:'Kalwar Road',area:9000,rate:0,face:'South',status:'Commercial Land',img:['~land2','land1']},
  {id:601,type:'farmhouses',title:'3 BHK Farmhouse',loc:'Sirsi Road',area:13500,rate:0,bed:3,bath:3,face:'East',status:'Ready to Move',img:['farm1','terrace','living','bed'],hot:1},
  {id:602,type:'farmhouses',title:'4 BHK Farmhouse',loc:'Ajmer Road',area:27225,rate:0,bed:4,bath:4,face:'North',status:'Ready to Move',img:['farm2','living','kitchen','bath']},
  {id:603,type:'farmhouses',title:'2 BHK Farmhouse',loc:'Kalwar Road',area:9000,rate:0,bed:2,bath:2,face:'West',status:'Ready to Move',img:['~farm1','kitchen','bed']},
  {id:701,type:'commercial',title:'Shop',loc:'Vaishali Nagar',area:250,rate:11850,face:'East',status:'Main Road',img:['shop1']},
  {id:702,type:'commercial',title:'Showroom',loc:'Vaishali Nagar',area:1200,rate:11850,face:'North',status:'Main Road',img:['~office1','shop1']},
  {id:703,type:'commercial',title:'Office Space',loc:'Ajmer Road',area:650,rate:0,face:'West',status:'Furnished',img:['office1','shop1']}
];

/* Rate list, rupees per sq ft: [area, rate] ya [area, kam se kam, zyada se zyada] */
const RATES = {
  Flat: [['Vaishali Nagar',6300],['Amrapali Circle',7030],['Gandhi Path',4550],['Vardhman Nagar',4800],['Nirman Nagar',7450],['Shyam Nagar',8400],['Mahapura',5900],['Dhawas',4750],['Sirsi Road',4250],['Ajmer Road',4200],['Kalwar Road',4250],['Sikar Road',4400],['Mansarovar',4350],['Mansarovar Extension',5000],['Jagatpura',5050],['Tonk Road',5400],['Malviya Nagar',7800],['Vidhyadhar Nagar',8300],['C-Scheme',13450]],
  Villa: [['Vaishali Nagar B Block',8500,9740],['Amrapali Circle',7090],['Vardhman Nagar',7200],['Nemi Nagar',5500],['Jaipur average',8600]],
  Plot: [['Vaishali Nagar',5300,6700],['DCM, Ajmer Road',5550],['Sirsi Road',3100,5450],['Mahapura',3550,7800],['Ajmer Road',2550,4500],['Kalwar Road',3890],['Mahindra World City',3200],['Jagatpura',4430,7780],['Mansarovar Extension',6650],['Goner',3230]]
};
const RATES_NOTE = 'Market asking rates, 2026. Call for the final rate.';

const PLACES = [
  {n:'Vaishali Nagar',img:'akshardham'},{n:'Amrapali Circle',img:'s-flat'},{n:'Gandhi Path',img:'flat4'},{n:'Vardhman Nagar',img:'villa4'},
  {n:'Nemi Nagar',img:'villa2'},{n:'Nirman Nagar',img:'villa3'},{n:'Sirsi Road',img:'land4'},{n:'Ajmer Road',img:'land1'},
  {n:'Mahapura',img:'land3'},{n:'Kalwar Road',img:'farm2'}
];

const DOCS = {
  Plot: ['JDA patta or lease deed','90-A order','Approved layout plan','Sale deed chain (past registries)','Encumbrance certificate','RERA number (scheme plot)','Seller ID and PAN'],
  Flat: ['RERA number','Approved building plan','Completion or occupancy certificate','Allotment letter or registry','Society NOC','Property tax receipt','Electricity and water bills'],
  Villa: ['JDA patta','Approved building plan','Sale deed chain','Encumbrance certificate','Property tax receipt','Electricity and water bills','Seller ID and PAN'],
  Land: ['Jamabandi (nakal)','Khasra map','Girdawari','Land use or 90-A conversion','Sale deed chain','Encumbrance certificate','Seller ID and PAN']
};

const GALLERY = {
  Jaipur:['hero2','patrika','jalmahal','amber','hero','albert','chaupar','akshardham','bazaar'],
  Homes:['s-villa','villa2','villa3','villa4','farm1','farm2'],
  Flats:['s-flat','flat1','flat2','flat4'],
  Interior:['living','kitchen','bed','terrace','bath','bed2','kitchen2','balcony'],
  Land:['land3','land2','land1','land4']
};
const ALT = {hero:'Jaipur, Hawa Mahal',hero2:'Hawa Mahal and Amer Fort, Jaipur',hawa:'Hawa Mahal, Jaipur',patrika:'Patrika Gate, Jaipur',chaupar:'Chhoti Chaupar, Jaipur',bazaar:'Jaipur bazaar',wtp:'World Trade Park, Jaipur',jalmahal:'Jal Mahal, Jaipur',amber:'Amer Fort, Jaipur',amber2:'Amer Fort, Jaipur',albert:'Albert Hall Museum, Jaipur',akshardham:'Akshardham Temple, Vaishali Nagar',vaishali:'Vaishali Nagar, Jaipur'};
const CREDITS = 'Wikimedia Commons: Jal Mahal, Amer Fort, Albert Hall by A.Savin (Free Art License). Patrika Gate by Bibhas87, Akshardham by Priya1208, Chhoti Chaupar by Vraj Acharya, WELL Labs (CC BY-SA 4.0). Jaipur bazaar by Hans A. Rosbach (CC BY-SA 3.0). Vaishali Nagar by Tusharnigam (public domain). Shop and office: Unsplash. Photos are cropped.';

/* Property advice page: [icon, question, answer] */
const ADVICE = [
  ['scale','Flat or plot?','Choose a flat if you want to move in soon. Choose a plot if you want to build your own way or hold it for the long term.'],
  ['file-check','What should I check first in a plot?','The JDA patta, the 90-A order and the approved layout. The owner name and plot number must match in all three.'],
  ['shield-check','Why ask for the RERA number?','A new scheme or project can be looked up by its RERA number on the Rajasthan RERA website, which shows both the project and the builder.'],
  ['badge-indian-rupee','How much does registry cost?','About 8.98% in a male or joint name, and about 7.65% in a female-only name. This includes stamp duty, surcharge and 1% registration.'],
  ['percent','How much home loan can I get?','Usually 75% to 90% of the property value. Registry cost is not covered by the loan, so keep it aside.'],
  ['map-pin','What should I look at on a site visit?','The actual road width, water, sewer, electricity and nearby construction. Go once in the day and once in the evening.'],
  ['handshake','What should I do before paying token money?','Get the amount, dates and terms in writing. Pay through the bank instead of cash and keep the receipt.'],
  ['landmark','Buying farm land?','Check the jamabandi, the khasra map and the access road. To build a house, the land use has to be converted first.']
];
const ADVICE_NOTE = 'General information. Have your lawyer check the documents before you decide.';

/* page name -> [title, search description] */
const PAGES = {
  home:['Home','Buy flats, villas, plots, land and farmhouses in Jaipur with Anil Kumar Swami, Real Estate Adviser, 10 years experience. Per sq ft rate list, EMI calculator and site visits.'],
  properties:['All Properties','Flats, villas, plots, land, bungalows, farmhouses and commercial property for sale in Jaipur. Filter by budget and location.'],
  flats:['Flats','2, 3 and 4 BHK flats for sale in Vaishali Nagar, Gandhi Path and Sirsi Road, Jaipur.'],
  villas:['Villas','3, 4 and 5 BHK villas for sale in Vaishali Nagar and Amrapali Circle, Jaipur.'],
  bungalows:['Bungalows','Bungalows for sale in Vaishali Nagar and Nirman Nagar, Jaipur.'],
  plots:['Plots','Residential plots from 100 to 500 gaj in Vaishali Nagar, Sirsi Road and Ajmer Road, Jaipur.'],
  land:['Land','Farm land and commercial land for sale in Jaipur: Sirsi Road, Ajmer Road and Kalwar Road.'],
  farmhouses:['Farmhouses','Farmhouses for sale near Jaipur: Sirsi Road, Ajmer Road and Kalwar Road.'],
  commercial:['Commercial','Shops, showrooms and office space for sale in Vaishali Nagar, Jaipur.'],
  rates:['Rate List','Jaipur property rate list 2026: flat, villa and plot rates per sq ft and per gaj, area by area.'],
  locations:['Locations','Vaishali Nagar and nearby: Sirsi Road, Ajmer Road, Gandhi Path and Amrapali Circle.'],
  'price-calculator':['Price Calculator','Work out the total price of a plot, flat or villa in Jaipur with stamp duty and registration.'],
  emi:['EMI Calculator','Home loan EMI calculator: enter the loan, interest and years to see the monthly EMI.'],
  'area-converter':['Area Converter','Convert sq ft, gaj, sq meter, bigha, biswa and acre using Rajasthan units.'],
  documents:['Documents','Documents to check before buying a plot, flat, villa or land in Jaipur.'],
  advice:['Property Advice','Advice before buying property in Jaipur: JDA patta, RERA, registry cost, home loan and site visits. Ask Anil Kumar Swami.'],
  'site-visit':['Site Visit','Book a property site visit in Jaipur by WhatsApp or SMS.'],
  sell:['Sell Property','Sell your plot, flat, villa or land in Jaipur. Send the details on WhatsApp.'],
  gallery:['Gallery','Photo gallery: Jaipur, homes, flats, interiors and land.'],
  about:['About Us','Anil Kumar Swami, Real Estate Adviser with 10 years experience. Divya Residential Builder, Jaipur.'],
  contact:['Contact','Contact Divya Residential Builder by call, WhatsApp or SMS.'],
  saved:['Saved','Your saved properties.']
};
