/* ONE PROJECT LIST (S2, 16 Dec 2026). Every page reads its projects from here:
   the Archive, the homepage, the teaching page, the project pages and the Colllab, Grassspace and Doris Quek pages.
   It holds all 68 rows of the master project list in DQ Archive (00 Master/02 Content, "261212 Master project list.csv").
   Change a project here, and keep the master list on the SSD in step.

   Columns:
    name · chinese · year label · year (for sorting and the map) · outcomes · lead platform · platforms
    · focus (Creative Archival, Art & Curatorial, Material & Tectonic, Participatory Build, Space Activation:
      L = lead, s = some, - = none) · page id · kind · code · practice · status · online
   kind: p = practice project (Colllab, Grassspace, Doris Quek), shown in the Archive and the homepage
         t = UCSI teaching studio, shown on the teaching page only
         u = still to decide, practice or teaching (shown in both until Doris decides)
         i = Grassspace interior, shown in the Interiors cards on the Grassspace page
         x = on the master list but not online (no page yet)
   online: yes / no / proposed / shared (shares another project's page; that page id follows)
   Rows that are not online may end with a link to an outside page.
   Platform key "DorisQuek" is shown as Doris Quek.
   To-confirm details use T('…'), which shows as a blue placeholder. */
(()=>{
const T=s=>'<span class="tbc">'+s+'</span>';
const ROWS=[
// projects with their own page, in Archive order (newest first)
['Revisit Sungai Lembing','重见林明','2026–27',2026,'Exhibition Digital','Grassspace','Grassspace Colllab','LLsLs','sungai-lembing','p','GS 2602','Grassspace','Active','yes'],
['Reflections of New Villages','映照新村','2025–26',2026,'Exhibition Digital','Grassspace','Grassspace Colllab','LLs--','new-villages','p','GS 2505','Grassspace','Active','yes'],
['Rezeki','隨遇而生','2026',2026,'Exhibition Digital','Colllab','Colllab','LLs--','rezeki','p','CL 2600','Colllab','Active','yes'],
['Chung Hwa Centenary Museum','中华女校百年印记','2026',2026,'Exhibition','Grassspace','Grassspace','sL---','chung-hwa','p','GS 2503','Grassspace','Active','yes'],
['Unfolding Daylight','','2026',2026,'Installation','UCSI','UCSI','--L--','unfolding-daylight','t','UC 2601','Teaching','Active','yes'],
['Xiao En Memorial Park','之索椅親','2026',2026,'Installation','Grassspace','Grassspace','-sL--','xiao-en','p','GS 2601','Grassspace','Active','yes'],
['Eco-Material × Water Workshop','','2026',2026,'Workshop','UCSI','UCSI','--Ls-','cycu-eco-materiality','t','CL 0000','Teaching','Past','yes'],
['Origami Architecture Workshop','','2026',2026,'Workshop Digital','Grassspace','Grassspace','--L--','origami','p','GS 0000','Grassspace','Past','yes'],
['Creative Archival Workshop','','2025–26',2026,'Workshop','Grassspace','Grassspace','L--L-','creative-archival','p','GS 2501','Grassspace','Active','yes'],
['Re:imagining Charcoal','再造炭想','2024–25',2025,'Exhibition Workshop','Colllab','Colllab','LsL-s','reimagining-charcoal','p','CL 0000','Colllab','Past','yes'],
['Gap_Space.Pasar','','2025–26',2026,'Workshop','Colllab','Colllab','L-ssL','gap-space','p','CL 2500','Colllab','Active','yes'],
['Hands Together','','2024–25',2025,'Live-Build','UCSI','UCSI','--LLL','hands-together','t','UC 2401','Teaching','Past','yes'],
['Light-Up Sinderut','','2024–25',2025,'Live-Build','Colllab','Colllab','---L-','light-up-sinderut','p','CL 0000','Colllab','Past','yes'],
['Barely Grounded','','2024',2024,'Installation Workshop','Grassspace','Grassspace','--LsL','barely-grounded','p','GS 0000','Grassspace','Past','yes'],
['Horizons of Intersection: Symphony Pavilion','','2024',2024,'Installation Workshop','Grassspace','Grassspace UCSI','--LsL','symphony-pavilion','p','GS 0000','Grassspace','Past','yes'],
['Sho\'ka Participatory Game','','2024',2024,'Workshop','Colllab','Colllab','---L-','shoka','p','CL 0000','Colllab','Past','yes'],
['Reel Life Archival','沿海档案','2023–26',2023,'Research Digital','Colllab','Colllab','LL-s-','reel-life','p','CL 0000','Colllab (with Teaching)','Active','yes'],
['Unreel Pangkor Living Museum','','2023',2023,'Exhibition','Colllab','Colllab','LssLL','unreel','p','CL 0000','Colllab','Past','yes'],
['Living Museum Studio','','2023',2023,'Studio Live-build','UCSI','UCSI','--LsL','living-museum-studio','t','UC 2301','Teaching','Past','yes'],
['Body Architecture','','2022–23',2022,'Studio Digital','UCSI','UCSI','-Ls--','body-architecture','t','UC 2202','Teaching','Past','yes'],
['Invisible City · A Room to ___','','2022–23',2022,'Studio','UCSI','UCSI','-L---','invisible-city','t','UC 2204','Teaching','Past','yes'],
['Tan Kah Kee Memorial','','2023',2023,'Exhibition','Grassspace','Grassspace','sLs--','tan-kah-kee','p','GS 0000','Grassspace','Past','yes'],
['Hainan Museum','','2023',2023,'Exhibition','Grassspace','Grassspace','sLs--','hainan','p','GS 0000','Grassspace','Past','yes'],
['Forest School','','2023',2023,'Architecture','Grassspace','Grassspace','--L--','forest-school','p','GS 0000','Grassspace','Past','yes'],
['New Vernacular Ground','','2022',2022,'Installation','Grassspace','Grassspace','-sL--','new-vernacular-ground','p','GS 0000','Grassspace','Past','yes'],
['Paw\'s Eden','','2022',2022,'Live-Build','Colllab','Colllab','--sLL','paws-eden','p','CL 0000','Colllab','Past','yes'],
['Bamboo Joinery','','2022',2022,'Studio','UCSI','UCSI','--L--','bamboo-joinery','t','UC 2101','Teaching','Past','yes'],
['Project Cosimo','','2022–23',2022,'Studio','UCSI','UCSI','-L---','project-cosimo','t','UC 2203','Teaching','Past','yes'],
['Paper Reciprocal','','2021',2021,'Studio','UCSI','UCSI','--L--','paper-reciprocal','t','UC 2002','Teaching','Past','yes'],
['Lukis Siang Malam','','2020',2020,'Workshop','UCSI','UCSI','L----','lukis-siang-malam','t','UC 2001','Teaching','Past','yes'],
['Temu Tamu Timun','','2020–21',2020,'Exhibition Workshop','UCSI','UCSI','L----','temu-tamu-timun','t','UC 2003','Teaching','Past','yes'],
['Keramat Garden Library','','2020–21',2021,'Live-Build','Colllab','Colllab','--LLL','keramat','p','CL 0000','Colllab','Past','yes'],
['Dualogue','','2020–21',2021,'Digital','Colllab','Colllab','-L-s-','duologue','p','CL 0000','Colllab','Past','yes'],
['Public Plays · Belemang Playscape','','2020',2020,'Live-Build','Colllab','Colllab','--LLL','public-plays','p','CL 0000','Colllab','Past','yes'],
['Pasal Pasar','','2018–19',2019,'Exhibition Workshop','DorisQuek','DorisQuek','LL---','pasal-pasar','p','DQ 1801','Doris Quek','Past','yes'],
['Form Play Precedence','','2022',2022,'Studio','UCSI','UCSI','--L--','form-play','t','UC 2201','Teaching','Past','yes'],
['Wooden Joinery','','2018–20',2018,'Studio','UCSI','UCSI','--L--','wooden-joinery','t','UC 1801','Teaching','Past','yes'],
['PJ6 Micro Park','','2018–19',2019,'Live-Build','DorisQuek','DorisQuek','--ssL','pj6-micro-park','p','DQ 1803','Doris Quek','Past','yes'],
['Activating KongsiKL','','2018',2018,'Installation','DorisQuek','DorisQuek','---sL','kongsikl','p','DQ 1601','Doris Quek','Past','yes'],
['Parking Day · Carpark Intervention','','2018–19',2018,'Installation','DorisQuek','DorisQuek','----L','parking-day','p','DQ 1802','Doris Quek','Past','yes'],
['Cosmicomic Toyscape','','2017',2017,'Exhibition Workshop','DorisQuek','DorisQuek','-Lss-','cosmicomic','p','DQ 1701','Doris Quek','Past','yes'],
['Urban Linear Park','','2016',2016,'Installation','UCSI','UCSI','----L','urban-linear-park','t','UC 1602','Teaching','Past','yes'],
['Latrine Project','','2016–17',2016,'Live-Build','UCSI','UCSI','---L-','latrine','t','UC 1603','Teaching','Past','yes'],
['Tracing Calvino','','2016',2016,'Workshop','DorisQuek','DorisQuek','-L---','tracing-calvino','p','DQ 1602','Doris Quek','Past','yes'],
['Miniature Town','','2016',2016,'Studio','UCSI','UCSI','-L---','miniature-town','t','UC 1601','Teaching','Past','yes'],
['Sasaran Installation Park','','2012',2012,'Live-Build','DorisQuek','DorisQuek','s-LLL','sasaran','p','DQ 1201','Doris Quek','Past','yes'],
// Grassspace interiors (cards and photos on the Grassspace page)
['Rustic Korean Bar','','2016',2016,'Interior','Grassspace','Grassspace','-----','rustic-korean-bar','i','GS 0000','Grassspace','Past','yes'],
['Curvi Coffee Bar','','2017',2017,'Interior','Grassspace','Grassspace','-----','curvi-coffee-bar','i','GS 0000','Grassspace','Past','yes'],
['Rice Lightbox Noodle','','2020',2020,'Interior','Grassspace','Grassspace','-----','rice-lightbox-noodle','i','GS 0000','Grassspace','Past','yes'],
['Acrylic Tube Noodle','','2022',2022,'Interior','Grassspace','Grassspace','-----','tubular-noodle-house','i','GS 0000','Grassspace','Past','yes'],
['Modular Block Tittar','','2019',2019,'Interior','Grassspace','Grassspace','-----','modular-blocks-tittar','i','GS 0000','Grassspace','Past','yes'],
['Casa Taynton','','2023',2023,'Interior','Grassspace','Grassspace','-----','casa-taynton','i','GS 0000','Grassspace','Past','yes'],
['Casa Sering','','2021–24',2021,'Interior','Grassspace','Grassspace','-----','casa-sering','i','GS 2105','Grassspace','Past','yes'],
// on the master list, not online
['Light-Up Nyamok','','2025',2025,'','Colllab','Colllab','-----','','x','CL 2501','Colllab','Active','shared','light-up-sinderut'],
['Star of the Sea','海星幼稚园','2023',2023,'','Colllab','Colllab','-----','','x','CL 0000','Colllab','Past','no','','https://colllab-my.github.io/#star-of-the-sea'],
['Tanjung Karang','','2026',2026,'','Grassspace','Grassspace','-----','','x','GS 2600','Grassspace','Active','no',''],
['Mokyee – How We Touched The Floor','','2026',2026,'','Grassspace','Grassspace','-----','','x','GS 2603','Grassspace','Active','no',''],
['NSB','','2026',2026,'','Grassspace','Grassspace','-----','','x','GS 2604','Grassspace','Active','no',''],
['Kwong Tung Museum','廣東義山','2025',2025,'','Grassspace','Grassspace','-----','','x','GS 2502','Grassspace','Active','no',''],
['Look Port Weld Visitor Centre','','2025',2025,'','Grassspace','Grassspace','-----','','x','GS 2504','Grassspace','Active','no',''],
['Tensile Flyship','','2024',2024,'','Grassspace','Grassspace','-----','','x','GS 0000','Grassspace','Past','proposed',''],
['ThinkCloud Website','','2024',2024,'','Grassspace','Grassspace','-----','','x','GS 0000','Grassspace','Past','no',''],
['TJML (ThinkCloud)','','2023',2023,'','Grassspace','Grassspace','-----','','x','GS 0000','Grassspace','Past','no',''],
['Taiping Clocktower','','2023',2023,'','Grassspace','Grassspace','-----','','x','GS 0000','Grassspace','Past','no',''],
['Powerplant','','2018',2018,'','Grassspace','Grassspace','-----','','x','GS 0000','Grassspace','Past','no',''],
['Kakigori','','',0,'','Grassspace','Grassspace','-----','','x','GS 0000','Grassspace','Past','no',''],
['Kimyang House','','',0,'','Grassspace','Grassspace','-----','','x','GS 0000','Grassspace','Past','no',''],
['Epic Communities','','2018',2018,'','','','-----','','x','','None','Past','no','']
];
const K=['n','zh','y','g','out','home','plat','f','id','kind','code','practice','status','online','page','link'];
window.PROJECTS=ROWS.map(r=>{const p=Object.fromEntries(K.map((k,i)=>[k,r[i]??'']));p.out=p.out?p.out.split(' '):[];p.plat=p.plat?p.plat.split(' '):[];return p});
/* the projects with their own page, as the pages have read them so far */
window.PLIST=window.PROJECTS.filter(p=>'ptu'.includes(p.kind));
window.PBYID=Object.fromEntries(window.PROJECTS.filter(p=>p.id).map(p=>[p.id,p]));
/* find a project by page id, or by name for one with no page */
window.PFIND=k=>window.PBYID[k]||window.PROJECTS.find(p=>p.n===k);
})();
