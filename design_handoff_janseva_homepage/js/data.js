/* Content in its final structure. Each array becomes one database table later.
   Items with sample:true are placeholders for layout approval only. */
(function(){
const day=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.toISOString().slice(0,10);};
const HO='022 22818178';
window.JANSEVA={
  contact:{phone:HO,tel:'+912222818178',email:'janseva@janseva.in',whatsapp:null,member:'https://ecloud.copass.in/netbanking/JansevaCooperativeCreditSocietyLimited.aspx'},
  notice:{sample:true,text:'An urgent message from the Society appears here, for example a branch closure.',start:day(-1),end:day(60)},
  products:[
    {id:'bridge',type:'finance',name:'Short-Term Bridge Trade Finance',line:'Buy goods for a trade, for up to 100 days.',why:'It supports a trade or a short gap in working capital, for up to 100 days.'},
    {id:'asset',type:'finance',name:'Asset Creation Finance',line:'Buy a machine or other productive asset.',why:'It is for productive assets that you or your business will use for the long term.'},
    {id:'business',type:'finance',name:'Business Development Finance',line:'Expand, improve or take up new work.',why:'It supports expansion, working capital and new business opportunities.'},
    {id:'vehicle',type:'finance',name:'Vehicle Finance',line:'Buy a vehicle for work or for yourself.',why:'It is for buying a vehicle for personal, professional or commercial use.'},
    {id:'empower',type:'finance',name:'Empowerment Finance',line:'Start earning through your own work.',why:'It is for self-employment and building a livelihood of your own.'},
    {id:'shlg',type:'finance',name:'SHLG Finance',line:'Take finance together as a self-help group.',why:'It is for Self-Help Loan Groups whose members share responsibility.'},
    {id:'amanah',type:'save',name:'Amanah Savings',line:'Save regularly.'},
    {id:'recurring',type:'save',name:'Recurring Investment',line:'Put in a fixed amount at regular intervals.'},
    {id:'general',type:'save',name:'General Investment Deposits',line:'Invest surplus funds in productive activity.'},
    {id:'spvfd',type:'save',name:'SPVFD',line:'Invest through one specific scheme.'}
  ],
  schemes:[{sample:true,name:'Name of the scheme',summary:'One or two plain sentences on what the scheme is for.',who:'Who can apply',benefit:'What the member receives',docs:'What to bring',start:day(-10),end:day(60),product:'asset',file:null}],
  events:[
    {sample:true,title:'Members’ meeting',date:day(20),time:'Time',venue:'Venue',branch:'Branch',text:'A short description of the event.'},
    {sample:true,title:'Self-help group training',date:day(41),time:'Time',venue:'Venue',branch:'Branch',text:'A short description of the event.'}],
  updates:[
    {sample:true,kind:'Circular',no:'Circular no.',title:'Title of a circular',date:day(-6),important:true},
    {sample:true,kind:'AGM notice',no:null,title:'Title of an AGM notice',date:day(-15)},
    {sample:true,kind:'Information',no:null,title:'Title of an information update',date:day(-27)}],
  docs:[
    {id:'fatwa-m',title:'Fatwa on Murabaha',lines:['The religious ruling on the cost-plus sale that Janseva uses to finance goods.'],desc:'The religious ruling on the cost-plus sale we use to finance goods.',file:null},
    {id:'fatwa-s',title:'Fatwa on Service Charge',lines:['The religious ruling on charging for the cost of a service.'],desc:'The religious ruling on charging for the cost of a service.',file:null},
    {id:'election',title:'Election results',lines:['Members elect the Board of Directors. The results are published here.'],desc:'Members elect the Board of Directors. The results are published here.',file:null},
    {id:'reg',title:'Registration',lines:['Registered in March 2010 under the Multi-State Cooperative Societies Act, 2002.','Registration number MSCS/CR/335/2010'],desc:'Registered in March 2010 under the Multi-State Cooperative Societies Act, 2002. Number MSCS/CR/335/2010.',file:null}],
  branches:[
    ['Mumbai, Colaba (head office)','Maharashtra','7/25 A, 2nd Floor, Grant Building, Arthur Bunder Road, near Radio Club, Colaba 400005',18.92,72.83],
    ['Mumbai, I. R. Road','Maharashtra','Aicmeu, Vazir Building, 1st Floor, 179 I. R. Road 400003',18.96,72.84],
    ['Mumbai, Kurla West','Maharashtra','Office 213, 2nd Floor, A Wing, Hi-Tech Shopping Centre, Vinoba Bhave Nagar 400070',19.07,72.88],
    ['Akola','Maharashtra','Halima Mansion, Kalal Chawl, near Deepak Chowk',20.71,77],
    ['Nanded','Maharashtra','1st Floor, Wasim Complex, near Bismillah Masjid, New Kela Market 431604',19.15,77.32],
    ['Parbhani','Maharashtra','Shop 21 and 22, 1st Floor, Lucky Complex, beside Raghuveer Talkies, Old Mondha 431401',19.27,76.77],
    ['Aurangabad','Maharashtra','Fatema Manzil, opposite Ek Khana Masjid, Shah Siraj Road, Rohila Gali 431001',19.88,75.34],
    ['Nashik','Maharashtra','Opposite Ayesha Masjid, Ayesha Nagar, Wadala Road 422001',20,73.79],
    ['Hyderabad','Telangana','Shop 6, 3rd Floor, Mawin Gold Complex, opposite Prince Hotel, Mehdipatnam',17.39,78.44],
    ['Bengaluru','Karnataka','21 Cunningham Road, HVS Court, below Sanman Hotel 560052',12.98,77.59],
    ['Mysuru','Karnataka','178 City Plaza, M. G. Road, Udayagiri 570019',12.31,76.66],
    ['Hunsur','Karnataka','GS Complex, 1st Floor, TAPCMS Road 571105',12.31,76.29],
    ['Udupi','Karnataka','4th Floor, Raj Tower, near City Bus Stand 576101',13.34,74.75],
    ['Gangolli','Karnataka','Anjuman Complex, Main Road, near Post Office 576216',13.65,74.67],
    ['Chennai, Nungambakkam','Tamil Nadu','1st Floor, TMA Towers, 19 Thirumoorthy Nagar Main Road',13.06,80.24,'044 43837159'],
    ['Chennai, Perambur','Tamil Nadu','138 Perambur High Road, IFT Lane, Jamalia 600012',13.11,80.25],
    ['Vaniyambadi','Tamil Nadu','134, 1st Floor, Malang Road',12.68,78.62],
    ['Lalpettai','Tamil Nadu','10-11 Mubarak Masjid Complex, Quaid-e-Millath Street, Cuddalore district',11.3,79.56],
    ['Madurai','Tamil Nadu','1st Floor, Hajee Sathar Complex, Kuruvikaran Salai, Anna Nagar 625020',9.92,78.14],
    ['Tirunelveli, Melapalayam','Tamil Nadu','105-C/4 Nethaji Road, Jha Complex 627005',8.7,77.71],
    ['Kayalpatnam','Tamil Nadu','34C, 1st Floor, Main Road',8.57,78.12],
    ['Nagercoil','Tamil Nadu','7 Afham Complex, Parakkai Road, near IOB Branch, Elankadai 629002',8.18,77.43],
    ['Indore','Madhya Pradesh','House 13, Scheme 102, behind Pulse Hospital, Manik Bagh Road 452014',22.7,75.86],
    ['Aligarh','Uttar Pradesh','Kokan Villa, Main Road, Iqra Colony, New Sir Syed Nagar 202002',27.9,78.08],
    ['Bhadohi','Uttar Pradesh','Kazipur Road, Bata Gali, Sant Ravidas Nagar 221401',25.39,82.57],
    ['Delhi, Okhla','Delhi','E-3, 1st Floor, Scholar School Lane, near Hari Kothi, Abul Fazal Enclave Part 1, Jamia Nagar 110025',28.56,77.29],
    ['Darbhanga','Bihar','Shop 3, opposite Shiv Mandir, near Yatim Khana, Imam Badi 846001',26.15,85.9],
    ['Gaya','Bihar','Opposite Railway Hospital, Lietch Road',24.8,85],
    ['Kolkata','West Bengal','25 Bright Street 700017',22.54,88.37],
    ['Rourkela','Odisha','1st Floor, Salam Complex, Main Road 769001',22.25,84.86]
  ].map(b=>({city:b[0],state:b[1],address:b[2],lat:b[3],lng:b[4],phone:b[5]||null})),
  faqs:[
    ['Who can join?','Membership is open to people who accept the Society’s objectives, are legally able to enter a contract, and live or work in the area where the Society operates. <span class="cf">[Confirm current bye-laws with Society]</span>'],
    ['Is it really interest-free?','In a Murabaha sale the Society buys the goods and sells them to you at a price you both agree. You owe that price. No interest is added to it over time. A service charge may apply to some services, and there is a separate fatwa on this.'],
    ['How are margins set?','You see the cost price and our margin before you sign, and both are written down. How the Society arrives at the margin: <span class="cf">[Confirm with Society]</span>'],
    ['Are returns guaranteed?','No. Money you invest is used in business activity, and business can make a loss. Read the terms of each product before you decide.'],
    ['Are deposits insured?','No. Janseva is a cooperative credit society. Deposits with the Society are not covered by DICGC deposit insurance.'],
    ['What documents do I need?','For finance, a supplier’s quotation for the item is a good start. Your branch will tell you what else is needed. Full list: <span class="cf">[Confirm with Society]</span>. Please do not send identity or account details through this website.']
  ]
};})();
