// Public evidence for SPARC, design version V2 of 2020. Everything about the plasma is a design value or a projection: no source opened here reports a plasma.
// Where two sources or two dates disagree, both rows stay. Nothing is averaged.
(function(root) {
  const blog='https://blog.cfs.energy/';
  const sources=[
    ['Overview, 2020','Overview of the SPARC tokamak','A. J. Creely and others, J. Plasma Phys. 86, 865860502','https://doi.org/10.1017/S0022377820001257','2020-09','Table 1 gives the V2 parameters and the ITER column. Table 2 gives the projected performance. Section 3 describes the hardware. Figure 2 is the cross-section: its drawn lines were read to about 0.5 cm.'],
    ['Core predictions, 2020','Predictions of core plasma performance for the SPARC tokamak','P. Rodriguez-Fernandez and others, J. Plasma Phys. 86, 865860503','https://doi.org/10.1017/S0022377820001075','2020-08','Computer predictions of temperature, fusion power and gain for the V2 design.'],
    ['Model coil, 2023','The SPARC Toroidal Field Model Coil Program','Z. S. Hartwig and others, arXiv:2308.12301','https://arxiv.org/abs/2308.12301','2023-08','Table I compares the tested model coil with one SPARC coil as designed in 2021. The text gives the test results and the damage found.'],
    ['Divertor, 2020','Divertor heat flux challenge and mitigation in SPARC','A. Q. Kuang and others, J. Plasma Phys. 86, 865860505','https://doi.org/10.1017/S0022377820001117','2020-09','Heat loads, swept strike points, target options and the lack of cooling during a pulse.'],
    ['Antennas, 2020','Physics basis for the ICRF system of the SPARC tokamak','Y. Lin, J. C. Wright and S. J. Wukitch, J. Plasma Phys. 86, 865860506','https://doi.org/10.1017/S0022377820001269','2020-09','Antenna concepts, straps, ports, frequency and transmitters.'],
    ['Disruptions, 2020','MHD stability and disruptions in the SPARC tokamak','R. Sweeney and others, J. Plasma Phys. 86, 865860507','https://doi.org/10.1017/S0022377820001129','2020-09','Forces on the vessel, error field coils (figure 4) and the runaway electron coil idea.'],
    ['Vessel arrives','Half of SPARC’s heart, a 48-ton steel vessel, arrives at CFS','Commonwealth Fusion Systems',blog+'half-of-sparcs-heart-a-48-ton-steel-vessel-arrives-at-cfs/','2025-10-28','First half of the vacuum vessel, its weight and the tungsten parts to be fitted.'],
    ['Assembly starts','CFS takes its next step toward fusion energy: assembling the SPARC tokamak','Commonwealth Fusion Systems',blog+'cfs-takes-its-next-step-toward-fusion-energy-assembling-the-sparc-tokamak/','2025-03-25','Cryostat base: size, weight and tasks. Weight of the machine and planned order of assembly.'],
    ['First magnet','CFS delivers its first fusion magnet — a stronger, smaller design','Commonwealth Fusion Systems',blog+'cfs-delivers-its-first-fusion-magnet-a-stronger-smaller-design/','2026-01-06','Weight, number, pancakes and winding type of the toroidal field magnets as built.'],
    ['75% done','Our SPARC fusion facility is now about 75% done','Commonwealth Fusion Systems',blog+'our-sparc-fusion-facility-is-now-about-75-done-take-a-virtual-tour-of-the-progress/','2026-04-09','State of the hall: both vessel halves and two of the 18 magnets.'],
    ['Status, November 2026','How CFS will rev up our SPARC tokamak for its Q>1 fusion moment','Commonwealth Fusion Systems',blog+'how-cfs-will-rev-up-our-sparc-tokamak-for-its-q1-fusion-moment/','2026-11-02','Newest status opened here: still in assembly, switch-on expected in 2027. Also the options for the first campaign.'],
    ['Cryogenics','Cryogenics: how we’ll make our fusion machine magnets colder than Pluto','Commonwealth Fusion Systems',blog+'cryogenics-how-well-make-our-fusion-machine-magnets-colder-than-pluto/','2026-09-16','Helium temperature, 10-second pulses and the time to cool down between them.'],
    ['Reasons for confidence','Why CFS is confident we’ll demonstrate net fusion energy: Q>1','Commonwealth Fusion Systems',blog+'why-cfs-is-confident-well-demonstrate-net-fusion-energy-q1/','2026-08-28','The owner’s own case, with the dates of both model coil tests.'],
    ['Triple products, 2025','Continuing progress toward fusion energy breakeven and gain as measured against the Lawson criteria','S. E. Wurzel and S. C. Hsu, arXiv:2505.03834','https://arxiv.org/abs/2505.03834','2025','Table I gives temperature, density, confinement time and triple product. SPARC and ITER are listed there as projected.'],
    ['Triple products, 2021','Progress toward fusion energy breakeven and gain as measured against the Lawson criterion','S. E. Wurzel and S. C. Hsu, arXiv:2105.10954','https://arxiv.org/abs/2105.10954','2022-01','The same SPARC values in table VI, with 2025 as the expected year.'],
    ['Error field coils, 2026','SPARC Tokamak Error Field Expectations and Physics-Based Correction Coil Design','N. C. Logan and others, arXiv:2601.12469','https://arxiv.org/abs/2601.12469','2026-01','Number, rows and turns of the error field coils.'],
    ['Vertical stability, 2024','Implications of Vertical Stability Control on the SPARC Tokamak','A. O. Nelson and others, arXiv:2401.09613','https://arxiv.org/abs/2401.09613','2024-01','Copper stability coils inside the vessel, and the decision to leave out the stability plates.'],
    ['Limiter tiles, 2026','Thermal modeling of runaway electron induced damage in the SPARC tokamak','T. Rizzi and others, arXiv:2603.03893','https://arxiv.org/abs/2603.03893','2026-03','Tungsten heavy alloy in the outer limiters. The authors call their tile notional, not final.'],
    ['Gas injection, 2025','Modeling the effect of MHD activity on runaway electron generation during SPARC disruptions','R. Datta and others, arXiv:2512.05709','https://arxiv.org/abs/2512.05709','2025-12','Six gas valves that end a failing plasma gently, and the runaway electron coil.'],
    ['ITER figures','The device','Fusion for Energy, the European ITER agency','https://fusionforenergy.europa.eu/the-device','Undated','Plasma volume of ITER.'],
    ['Pulsed coils, 2024','Development of a high current density, high temperature superconducting cable for pulsed magnets','C. Sanabria and others, Supercond. Sci. Technol. 37, 115010','https://doi.org/10.1088/1361-6668/ad7efc','2024-10','Table 1 lists the solenoid and ring coils of a later design than V2. The text reports the test of the solenoid model coil. Read in an open-access copy.'],
    ['Pancakes','CFS fusion progress: We’ve built more than half of SPARC’s magnet ‘pancakes’','Commonwealth Fusion Systems',blog+'cfs-fusion-progress-weve-built-more-than-half-of-sparcs-magnet-pancakes/','2025-01-08','How a stack of pancakes goes into its two-part steel case.'],
    ['Public model files','SPARCPublic','Commonwealth Fusion Systems, MIT licence','https://github.com/cfs-energy/SPARCPublic','2022 to 2023','Simplified coil and wall positions for physics codes. The files say that they do not show the exact geometry, so nothing here is drawn from them.'],
    ['Vessel fit-out','CFS begins preparing a home for our 100 million degree fusion plasma','Commonwealth Fusion Systems',blog+'cfs-begins-preparing-a-home-for-our-100-million-degree-fusion-plasma/','2026-05-14','Weight of the whole vessel, tungsten parts and how the halves will be joined.'],
    ['Almost 80%','SPARC progress, DOE Milestone approvals reflect CFS power plant maturity','Commonwealth Fusion Systems',blog+'sparc-progress-doe-milestone-approvals-reflect-cfs-power-plant-maturity/','2026-08-05','Share of the work done in August 2026.'],
    ['Early campaigns','Overview of the early campaign diagnostics for the SPARC tokamak','M. L. Reinke and others, Rev. Sci. Instrum. 95, 103518 (abstract)','https://doi.org/10.1063/5.0218254','2024-10','Plan of the first two campaigns: power, current, fuel and number of diagnostics.']
  ];
  const SOURCES=sources.map(([short,title,who,url,date,gives],i)=>({id:'S'+(i+1),short,title,who,url,date,gives,accessed:'2026-12-25'}));
  const GROUPS=[{id:'inside',name:'Plasma and wall'},{id:'field',name:'Magnets'},{id:'boundary',name:'Vessel and structure'},{id:'heating',name:'Heating system'}];
  const a='assumed', d='derived', u='awaiting', fig='Figure 2, ±0.5 cm';
  const PARTS=[], SUBMAP={}, SUBDOCS={};
  function part(id,name,group,count,color,what,specs,know='',basis=a){PARTS.push({id,name,group,count,color,what,specs,know,basis,connects:[]})}
  function sheet(id,sub,rows,note){SUBMAP[id+'|'+sub]=id+'|'+sub;SUBDOCS[id+'|'+sub]={title:sub,rows,note}}

  // ---------- Plasma and wall ----------
  part('plasma','Plasma','inside',1,'#f6509e','A ring of hot, electrically charged gas held by magnetic fields. The fuel will be deuterium and tritium (D-T). SPARC has not made a plasma in any source opened here.',[
    ['Major radius, design','1.85 m','S1'],['Minor radius, design','0.57 m','S1'],['Plasma current, design','8.7 MA','S1'],['Elongation and triangularity, design','1.97 and 0.54','S1'],
    ['Fusion power, projected','140 MW','S1'],['Fusion power, computer prediction','About 100 MW','S2'],['Fusion gain Q, projected','11','S1'],['Fusion gain Q, computer prediction','9.0','S2'],['Mission','Q above 2','S1'],
    ['Flat part of the pulse, design','10 s','S1'],['Mean temperature, projected','7.3 keV','S1'],['Energy confinement time, projected','0.77 s','S1'],
    ['Outline drawn','Figure 2, ±0.5 cm','S1'],['Volume against ITER','About 2%','S1'],['Volume of ITER','830 m³','S20'],['Volume against ITER, 2023 paper','About 1 ÷ 35 = 2.9%','S3'],['Drawn volume','About 20 m³ from the mesh, without the legs',d]
  ],'Two methods give two gains. The simple one gives 11 and the detailed one gives 9. Both are projections. The outline closes on two X-points, so heat leaves at the top and at the bottom.','spec');
  sheet('plasma','Plasma boundary',[['X-points drawn','R 1.535 m, Z ±1.125 m, figure 2','S1'],['Legs drawn','4, to the targets in figure 2','S1'],['Colour','Pink edge, clear core',a]],'The X-points are where the field lines cross and open towards the divertors.');

  part('divertor','Divertors','inside',36,'#7f8ea1','Heat and particles that leave the plasma follow field lines to these targets, at the top and at the bottom.',[
    ['Divertors','2, upper and lower','S1'],['Form','Continuous around the ring, tightly baffled','S1'],['Target surfaces','Figure 2, ±0.5 cm','S1'],
    ['Heat flow along the field, unprotected','More than 10 GW/m²','S4'],['Cooling during a pulse','None: the tiles store the heat','S4'],['Strike point sweep','About 1 Hz in the abstract, 0.8 Hz in the design section','S4'],
    ['Material, 2020','Tungsten or carbon, not decided','S4'],['Material, 2026','Tungsten and tungsten alloys','S24'],['Sectors drawn','2 × 18 = 36',d],['Tile modules, as built',null,u],['Fixings to the vessel',null,u]
  ],'A small machine has small targets, so the same heat lands on less tile. The design sweeps the hot line back and forth to spread it. The names of the surfaces here are ours.');
  sheet('divertor','Inner target',[['Outline',fig,'S1'],['Swept area','About 2.6 m²','S4'],['Tile thickness drawn','24 mm',a]],'Takes the inner leg of the plasma edge.');
  sheet('divertor','Outer target',[['Outline',fig,'S1'],['Swept area','About 4.5 m²','S4'],['Tile thickness drawn','24 mm',a]],'The long slope takes the outer leg, which carries the most heat.');
  sheet('divertor','Leg divider',[['Outline',fig,'S1'],['Tile thickness drawn','24 mm',a]],'The tile between the inner and the outer leg.');
  sheet('divertor','Leg pocket',[['Outline',fig,'S1'],['Tile thickness drawn','24 mm',a]],'The narrow end of the outer slot. A long leg gives the heat more room to spread.');
  sheet('divertor','Baffle',[['Outline',fig,'S1'],['Tile thickness drawn','24 mm',a]],'It keeps gas in the slot and away from the main plasma.');
  sheet('divertor','Carrier and ribs',[['Shape drawn','Schematic',a],['Construction drawing',null,u]],'The model needs a back plate that joins the tiles. No public drawing of the real one was found.');

  part('wall','First wall','inside',54,'#60758b','Tiles that face the plasma on the inner side and beside the divertors.',[
    ['Surface',fig,'S1'],['Material, 2020','Tungsten or carbon, not decided','S1'],['Material, 2026','Tungsten and tungsten alloys','S24'],['Tile pattern drawn','Schematic',a],['Tile layout, as built',null,u]
  ],'Only the surface line is published. The split into tiles and the struts behind them are drawing choices.');
  sheet('wall','Inner wall tiles',[['Straight face','R 1.269 m, figure 2','S1'],['Thickness drawn','19 mm',a]],'On the inner side the plasma edge passes about 1 cm from this face.');
  sheet('wall','Shoulder tiles',[['Outline',fig,'S1'],['Thickness drawn','15 mm',a]],'They follow the plasma between the outer limiters and the divertor.');
  sheet('wall','Wall struts',[['Shape drawn','Schematic',a]],'Short plates that tie the shoulder to the vessel in this drawing.');

  part('limiters','Outer limiters','inside',18,'#4f6474','Raised beams on the outer side. A plasma that moves outwards touches them first.',[
    ['Surface',fig,'S1'],['Tile material, 2026 study','Heavy alloy with 97% tungsten','S18'],['Beams drawn','18, one at each coil',a],['Beams, as built',null,u]
  ],'The 2020 figure gives the line of the face, not the number of beams. A 2026 study describes its limiter tile as notional.');
  sheet('limiters','Limiter tiles',[['Face',fig,'S1'],['Pattern drawn','16 rows, 2 columns',a]],'The nose at the midplane is at R 2.43 m, 1 cm from the plasma edge.');
  sheet('limiters','Limiter beam',[['Shape drawn','Schematic',a]],'It carries the tiles on the vessel wall.');

  part('stability','Vertical stability coils and plates','inside',4,'#cc6637','A tall plasma tends to slip up or down. Two copper coils inside the vessel push it back.',[
    ['Coils inside the vessel','1 pair','S1'],['Coil material','Copper','S17'],['Coil position',fig,'S1'],['Plates in the 2020 design','1 upper and 1 lower','S1'],
    ['Plates in the final design, 2024 paper','Left out, as studied there','S17'],['Coil turns',null,u]
  ],'This model shows the 2020 design, so the plates are drawn. A 2024 paper reports that the final design does not include them.');
  sheet('stability','Stability coil',[['Section','10 × 10 cm, figure 2','S1'],['Joints and feeds',null,u]],'The two coils are wired against each other, so together they push the plasma up or down.');
  sheet('stability','Coil brackets',[['Shape and number drawn','18 per coil',a]],'The real supports are not in the sources opened here.');
  sheet('stability','Stability plate',[['Outline',fig,'S1'],['Thickness drawn','32 mm',a]],'A metal plate slows a moving plasma, because the movement drives currents in it. Shown without its supports.');

  // ---------- Magnets ----------
  part('tf','Toroidal field coils','field',18,'#d6d9df','18 D-shaped superconducting coils. They make the strong field that lets SPARC be small.',[
    ['Field on axis, design','12.2 T','S1'],['Coils','18',['S1','S9']],['Highest field on the conductor, 2021 design','23 T in the table, about 22 T in the text','S3'],
    ['Highest field in the winding pack, 2024 paper','25 T','S21'],
    ['Superconductor','REBCO, a high-temperature superconductor',['S1','S3']],['Pancakes per coil','16',['S3','S9']],['Turns per coil, 2021 design','200','S3'],['Current, 2021 design','31.3 kA','S3'],
    ['Cross-check of the field','2π × 1.85 m × 12.2 T ÷ µ₀ ÷ 18 coils = 6.27 MA; 200 × 31.3 kA = 6.26 MA',d],
    ['Coil size, 2021 design','3.0 × 4.3 m','S3'],['Drawn size','2.99 × 4.32 m, from figure 2','S1'],['Weight, 2021 design','18,025 kg','S3'],['Weight of the first magnet, 2025','24 tons','S9'],
    ['REBCO tape per coil, 2021 design','270 km','S3'],['Temperature, 2021 design','8 to 17 K','S3'],['Helium temperature, 2026','8 K','S12'],['Stored energy per coil, 2021 design','316 MJ','S3'],
    ['Width around the ring drawn','31 cm',a]
  ],'The size in the 2021 table matches the 2020 figure. The two weights come from different years, and the owner does not say which ton is meant. “Open a field coil” spreads its 16 pancakes.','spec');
  sheet('tf','Radial plates',[['Number','16 per coil',['S3','S9']],['Form','Flat steel plate with a spiral groove','S9'],['Steel in the model coil','Nitronic 40','S3'],['Pack section','6.26 MA ÷ 94 A/mm² = 666 cm²',d],['Plate thickness drawn','14.3 mm on the outer side, one every 15.5 mm',a]],'The turns are not insulated from each other. If a part of the tape fails, the current can cross the steel. The plates follow the D shape, and the inner leg is a wedge.');
  sheet('tf','REBCO turns',[['Turns per pancake','200 ÷ 16 = 12.5',d],['Turns drawn','12 rings, not a spiral',a],['Tape','Stacked in the groove, not twisted','S9'],['Fill in the model coil','Solder','S3']],'The copper colour marks where the current runs. The real tape stack is narrower than the bands drawn.');
  sheet('tf','Case body',[['Function','Holds the pancake stack','S22'],['Steel in the model coil','Nitronic 50','S3'],['Wall drawn','30 mm',a],['Welds and joints',null,u]],'The owner builds the case in two halves and welds them shut.');
  sheet('tf','Case cover',[['Form drawn','Flat lid',a],['Real split line',null,u]],'In this drawing the case opens on one flat side so that the stack can be seen.');

  part('cs','Central solenoid','field',6,'#ce8047','A stack of superconducting coils on the axis. Changing its current drives the current in the plasma.',[
    ['Coils','3 pairs, CS1 to CS3','S1'],['Superconductor','High-temperature superconductor','S1'],['Position and section',fig,'S1'],['Radius drawn','0.399 to 0.675 m, figure 2','S1'],['Total height drawn','2 × 1.906 = 3.81 m',d],
    ['Flux swing of all coils, design','42 Wb','S1'],['Radius, later design of 2024','CS1: 0.445 to 0.695 m; CS2 and CS3: 0.454 to 0.695 m','S21'],['Highest field, 2024','25, 18 and 16 T','S21'],['Model coil test, measured in 2024','5.7 T at 50 kA','S21'],['Turns',null,u]
  ],'These coils pulse, so they use an insulated cable. The 2024 paper calls the design bucked: the D coils push inwards on the solenoid. The V2 figure drawn here shows a gap of 6 cm between them.','spec');
  sheet('cs','Winding pack',[['Section',fig,'S1'],['Winding, 2024','In layers, twisted cable','S21'],['Turns and layers',null,u]],'Drawn as one solid block per coil.');
  sheet('cs','End plates',[['Shape drawn','Flat rings, 24 mm',a]],'They mark the ends of each coil.');

  part('pf','Poloidal field coils','field',8,'#b8622f','Four pairs of ring coils outside the D coils. They shape the plasma and hold it in place.',[
    ['Coils','4 pairs, PF1 to PF4','S1'],['Superconductor','High-temperature superconductor','S1'],['Position and section',fig,'S1'],['Largest outer diameter drawn','2 × 3.94 = 7.88 m',d],['PF4 radius, later design of 2024','3.72 to 3.98 m','S21'],['Highest field, 2024','6.9 to 10.1 T','S21'],['Turns',null,u]
  ],'All of them sit outside the D coils, so the D coils must be in place first. The 2024 paper gives slightly different sizes for all four pairs. The drawing keeps the 2020 ones.','spec');
  sheet('pf','Winding pack',[['Section',fig,'S1'],['Winding, 2024','In pancakes, twisted cable','S21'],['Turns and layers',null,u]],'Drawn as one solid block per coil.');
  sheet('pf','Seats on the coils',[['Shape and number drawn','18 per ring',a],['Support drawing',null,u]],'The model needs something to hold the rings. The real supports are not in the sources opened here.');

  part('divCoils','Divertor coils','field',4,'#cc6637','Copper ring coils between the vessel and the D coils. They move the X-points and the legs.',[
    ['Coils','2 pairs, Div1 and Div2','S1'],['Material','Copper','S1'],['Place','Inside the D coils, outside the vessel','S1'],['Position and section',fig,'S1'],['Turns and coolant',null,u]
  ],'They sit in a corner of the vessel wall, close to the plasma edge that they steer.','spec');
  sheet('divCoils','Copper blocks',[['Section of each coil','15 × 15 cm, figure 2','S1'],['Block pattern drawn','2 × 2',a]],'Shown so that the cut face reads as a winding.');

  part('efcc','Error field correction coils','field',18,'#b85231','Picture-frame coils around the vessel. They cancel small errors in the magnetic field.',[
    ['Rows','3: upper, midplane and lower',['S1','S16']],['Coils per row','6','S16'],['Turns, upper, midplane and lower','100, 92 and 100','S16'],['Position in the cross-section',fig,'S1'],['Span of each frame drawn','55°',a]
  ],'The 2026 paper confirms three rows of six. It gives the rows as angles of 59°, 0° and −59° from the midplane. The drawing keeps the positions of 2020.');
  sheet('efcc','Picture-frame coil',[['Section','8 × 8 cm, figure 2','S1'],['Corners drawn','Square',a]],'One bar stands for all turns.');

  // ---------- Vessel and structure ----------
  part('vessel','Vacuum vessel','boundary',18,'#9babbc','A double-walled steel ring. It holds the vacuum around the plasma and carries everything inside.',[
    ['Walls','2, with gas between them for heating and cooling','S1'],['Shielding between the walls','About half of the space','S1'],['Outline',fig,'S1'],
    ['Weight, 2026','96 tons, two halves of 48 tons',['S24','S7']],['Halves','2, both on site by April 2026','S10'],['Sectors drawn','18, to show the repeat',a],['Skin thickness drawn','20% of the wall',a],['Wall thickness',null,u],['Steel in a 2024 model','Nitronic, a model input','S17'],['Steel grade, as built',null,u]
  ],'The real vessel comes as two half rings, each with nine D coils around it. They will be welded together after they are fitted out. The 18 seams here only help you to lift one sector out.','spec');
  sheet('vessel','Outer wall',[['Corners',fig,'S1'],['Corners drawn','Sharp folds',a]],'The outer face turns towards the D coils.');
  sheet('vessel','Inner wall',[['Corners',fig,'S1'],['Corners drawn','Sharp folds',a]],'The inner face carries the tiles, the limiters and the antennas.');
  sheet('vessel','Shielding between the walls',[['Share of the space','About half','S1'],['Share drawn','45%',a],['Material',null,u]],'It slows neutrons before they reach the cold coils.');

  part('shield','Neutron shielding','boundary',18,'#364e69','Blocks between the vessel and the D coils. They keep neutron heat away from the cold magnets.',[
    ['Place','Between the vessel and the D coils','S1'],['Shape drawn','Inner side, top and bottom only',a],['Material',null,u],['Thickness and gaps',null,u]
  ],'The source says that the space is filled. The outer part is left out here so that the ports and coils stay visible.');
  sheet('shield','Shielding blocks',[['Split drawn','18 sectors',a],['Material',null,u]],'There is little room for shielding in a small machine. Neutron heating of the coils is one limit on the fusion power.');

  part('ports','Ports','boundary',54,'#939eaf','Openings between the D coils for heating, pumps, measurement and maintenance.',[
    ['Openings per coil gap','3: one at the midplane, one above and one below','S1'],['Midplane ports','18','S5'],['Openings in total','3 × 18 = 54',d],['Midplane port width, V2','55 cm','S5'],
    ['Midplane port height drawn','1.12 m',a],['Size and tilt of the angled ports drawn','18 × 18 cm, 36°',a],['Port schedule',null,u],['Joint type drawn','Illustrative flat seal',a]
  ],'The bolted cover shows how such a joint works. It is not the SPARC joint, and it gives no fitting instruction.');
  sheet('ports','Port duct',[['Inner width','55 cm','S5'],['Wall drawn','20 mm',a],['Length drawn','To R 3.92 m',a]],'It runs straight out between two D coils.');
  sheet('ports','Cover plate',[['Thickness drawn','30 mm',a],['Real port plugs',null,u]],'Real ports carry equipment here.');
  sheet('ports','Gasket',[['Thickness drawn','6 mm',a],['Seal type',null,u]],'It lies between the two flanges, inside the bolts.');
  sheet('ports','Bolts',[['Number drawn','22 per port',a],['Clamped stack drawn','30 + 6 + 30 = 66 mm',d],['Tightening torque',null,u]],'The shanks pass through both flanges.');
  sheet('ports','Nuts',[['Height drawn','16 mm',a],['Shank past the nut','110 − 66 − 16 = 28 mm',d]],'They sit on the vessel side of the flange.');
  sheet('ports','Angled duct',[['Position drawn','Middle of the sloping vessel wall',a],['Size',null,u]],'The upper and lower ports mirror each other.');
  sheet('ports','Angled cover',[['Shape drawn','Flat plate',a]],'Pumps and measurement lines are left out.');

  part('cryostat','Cryostat','boundary',3,'#c9cfd8','An outer vacuum chamber. It keeps heat from the room away from the cold magnets.',[
    ['Base diameter, as built','24 ft = 7.3 m','S8'],['Base weight, as built','75 tons','S8'],['Base material','Stainless steel','S8'],['Base in place','March 2025','S8'],['Side wall and lid drawn','Schematic',a],['Side wall and lid sizes',null,u]
  ],'Only the base has a public size. The V2 ring coil PF4 is 7.88 m across, wider than the base, so the drawn wall stands on a ring around it. The real side wall may be different.');
  sheet('cryostat','Cryostat base',[['Diameter','24 ft = 7.3 m','S8'],['Other tasks','Carries the weight, absorbs some neutrons, passes helium and power lines','S8'],['Thickness drawn','14 cm',a]],'It was the first part of SPARC to be set in the hall.');
  sheet('cryostat','Floor ring',[['Shape drawn','Schematic',a]],'A drawing choice that joins the published base to the drawn wall.');
  sheet('cryostat','Cryostat wall',[['Diameter drawn','8.8 m',a],['Height drawn','6.3 m',a]],'Sized to clear the V2 coils. No public size was found.');
  sheet('cryostat','Wall ribs',[['Number drawn','3',a]],'Outside stiffeners.');
  sheet('cryostat','Cryostat lid',[['Shape drawn','Shallow cone',a]],'Hidden in the cutaway.');

  part('supports','Coil supports','boundary',1,'#8791a0','Posts that carry the weight of the coils down to the cryostat base.',[
    ['Weight on the base','1,000 tons','S8'],['Shape and number drawn','1 ring, 18 posts',a],['Support drawing',null,u]
  ],'The owner says that the base carries the machine. How the load reaches it is not in the sources opened here.');
  sheet('supports','Support ring',[['Shape drawn','Schematic',a]],'Spreads the load over the base.');
  sheet('supports','Coil posts',[['Number drawn','18',a]],'One under each D coil. Real posts also stop heat from leaking into the cold coils.');

  // ---------- Heating ----------
  part('icrh','Ion cyclotron antennas','heating',12,'#aa8045','Radio waves from these antennas heat the plasma. SPARC uses no particle beams.',[
    ['Antennas, 2020 baseline','12, in 6 ports','S5'],['Straps per antenna','4','S5'],['Frequency','About 120 MHz','S5'],['Power to the plasma, design','Up to 25 MW','S1'],['Power in the first campaign, 2024 plan','Less than 10 MW','S26'],['Power per antenna, 2020','About 2 MW','S5'],['Total of 12 antennas','12 × 2 = 24 MW',d],
    ['Tilt of the straps','About 10°, along the field','S5'],['Front and back, radial',fig,'S1'],['Height, 2020 concept','About 35 cm','S5'],['Height drawn','36 cm',a],['Ports used',null,u],['Ports drawn','Every third one',a]
  ],'Each port holds one antenna above and one below the midplane, mounted on the vessel wall. The paper has a backup plan: three-strap antennas that slide in through a port.');
  sheet('icrh','Faraday screen',[['Bars drawn','15 rows',a]],'The bars let the wave through and shield the straps from the plasma.');
  sheet('icrh','Current straps',[['Number','4 per antenna','S5'],['Feed','At the ends, grounded in the middle','S5'],['Width and spacing, 2020 concept','8 cm, every 18.5 cm','S5']],'Alternating current in the straps launches the wave.');
  sheet('icrh','Antenna box',[['Shape drawn','Simplified box',a]],'Feed lines behind the box are left out.');

  const JOINS=[
    ['plasma','divertor','Particles that leave the edge follow field lines to the upper and lower targets.','S4'],
    ['plasma','wall','The inner wall stands about 1 cm from the plasma edge.','S1'],
    ['plasma','limiters','The limiters are the closest surface on the outer side.','S1'],
    ['plasma','tf','The strong field holds the charged particles around the ring.','S1'],
    ['plasma','cs','The solenoid drives the plasma current.','S1'],
    ['plasma','pf','The ring coils shape and position the plasma.','S1'],
    ['plasma','divCoils','These coils steer the X-points and the legs.','S1'],
    ['plasma','stability','Fast coils stop the plasma from slipping up or down.','S17'],
    ['plasma','efcc','Small currents here cancel errors in the main field.','S16'],
    ['tf','efcc','The coils are mounted on the inner side of the D coils. The brackets are not drawn.','S16'],
    ['plasma','icrh','Waves cross the gap between antenna and plasma.','S5'],
    ['divertor','vessel','The targets stand in the top and the bottom of the vessel. The mounts are not drawn.',a],
    ['wall','vessel','The tiles stand in front of the inner wall of the vessel.','S1'],
    ['limiters','vessel','Beams carry the tiles on the vessel wall.',a],
    ['stability','vessel','The coils sit inside the vessel. The brackets are illustrative.',['S1',a]],
    ['icrh','vessel','The antennas are mounted on the inside of the outer wall.','S5'],
    ['icrh','ports','Six midplane ports serve two antennas each.','S5'],
    ['ports','vessel','The ducts leave the double wall between two D coils.','S1'],
    ['divCoils','vessel','The copper coils lie in a corner outside the vessel wall.','S1'],
    ['efcc','vessel','The frames run around the vessel, clear of the ports.','S1'],
    ['shield','vessel','Shielding fills the space outside the vessel.','S1'],
    ['shield','tf','It keeps neutron heat out of the cold coils.','S1'],
    ['vessel','tf','The D coils surround the vessel without touching it.','S1'],
    ['cs','tf','The solenoid stands inside the ring of straight coil legs.','S1'],
    ['pf','tf','The ring coils lie outside the D coils. The seats are illustrative.',['S1',a]],
    ['supports','tf','Posts carry the D coils in this drawing.',a],
    ['supports','cryostat','The base carries the weight of the machine.','S8']
  ].map(([x,y,n,tag])=>{for(const p of PARTS)if([x,y].includes(p.id))p.connects.push(p.id===x?y:x);return [x,y,n,[].concat(tag)]});

  const ORDER={
    tf:{tag:a,steps:[
      {subs:['Case cover'],say:'Take the flat side off the steel case'},
      {subs:['Radial plates','REBCO turns'],say:'Fan out the 16 pancakes with their turns'}
    ]},
    divertor:{tag:a,steps:[
      {subs:['Leg pocket'],say:'Lift the end of the outer slot'},
      {subs:['Outer target'],say:'Free the long outer slope'},
      {subs:['Leg divider','Baffle'],say:'Take off the tiles around the X-point'},
      {subs:['Inner target'],say:'Free the inner target'}
    ]},
    ports:{tag:a,steps:[
      {subs:['Nuts'],say:'Take the nuts off on the vessel side'},
      {subs:['Bolts'],say:'Draw the bolts out along the port'},
      {subs:['Cover plate'],say:'Pull the cover clear'},
      {subs:['Gasket'],say:'Lift the seal off the flange'}
    ]},
    icrh:{tag:a,steps:[
      {subs:['Faraday screen'],say:'Move the screen towards the plasma'},
      {subs:['Current straps'],say:'See the four straps behind it'}
    ]}
  };

  const GLOSSARY=[
    ['REBCO','A thin tape with a superconducting layer of rare earth, barium, copper and oxygen. It carries current without loss, even in a very strong field.',/\bREBCO\b/],
    ['Superconductor','A material that carries current without any loss when it is cold enough.',/\bsuperconduct(?:or|ors|ing)\b/i],
    ['Pancake','A flat steel plate with the conductor wound in a spiral. 16 of them make one D coil.'],
    ['Divertor','The part of the chamber where heat and particles leave the plasma. SPARC has two.'],
    ['Limiter','A raised part of the wall that the plasma touches first.'],
    ['Toroidal','Along the ring, the long way around.'],
    ['Poloidal','Around the cross-section, the short way.'],
    ['X-point','The place where field lines cross, just before the divertor.'],
    ['Strike point','Where the edge of the plasma meets a divertor target.'],
    ['Fusion gain','Fusion power divided by the power put in to heat the plasma. Written as Q.',/\bfusion gain\b/i],
    ['Baffle','A plate that keeps gas in the divertor.'],
    ['Flange','A flat rim that joins two parts and carries the seal.'],
    ['D-T','Deuterium and tritium, the two fuels that fuse most easily.',/\bD-T\b/]
  ].map(([term,def,match])=>({id:term.toLowerCase().replace(/ /g,'-'),term,def,match:match||new RegExp('\\b'+term+'s?\\b','i')}));

  const NOT_DRAWN=[
    ['Runaway electron coil','A passive coil that spreads fast electrons when a plasma ends abruptly. In 2020 it was still an idea, and no final shape was found.','S6'],
    ['Gas injection valves','Six valves that end a failing plasma gently. Their places were not found.','S19'],
    ['Shielding on the outer side','The source says that the space is filled. It would hide the ports.','S1'],
    ['Diagnostics','About 50 are planned for the first campaigns. No list with positions was opened.','S26'],
    ['Helium, power and radio-frequency lines','Left out so that the machine stays readable.',a],
    ['Pumps and fuel systems','No layout was found in the sources opened here.',u],
    ['Assembly stands, hall and building','Outside this model.',a]
  ];

  // The size comparison. Both machines are drawn from the same four design numbers.
  const SIZE={
    title:'Why can SPARC be so small?',
    short:'Its field is 12.2 T, ITER’s is 5.3 T. A stronger field holds the heat in less space.',
    lead:'Plasma cross-sections on one scale, with the machine axis on the left. Both outlines are drawn from four design numbers: major radius, minor radius, elongation and triangularity. Both gains are projections, 11 for SPARC and 10 for ITER.',
    machines:[{name:'SPARC',kind:'own',R:1.85,a:.57,kappa:1.97,delta:.54,B:12.2},{name:'ITER',kind:'ref',R:6.2,a:2,kappa:1.85,delta:.48,B:5.3}],
    steps:[
      ['1. A strong field holds tighter','Charged particles circle around the field lines. Twice the field makes the circles half as wide, so the plasma can shrink too. What counts is size times field. Minor radius times field is 0.57 × 12.2 = 7.0 T m for SPARC and 2.0 × 5.3 = 10.6 T m for ITER. On that measure SPARC is two thirds of ITER. By size alone it is less than a third.',['S1',d]],
      ['2. A strong field allows more pressure','The field can hold plasma pressure up to a small share of its own pressure, and that grows with the square of the field. Fusion power per volume grows with the square of the plasma pressure. Together that is the fourth power: (12.2 ÷ 5.3)⁴ = 28. SPARC plans to use only part of this. Its design gives about 7 MW per cubic metre, ITER’s gives 500 ÷ 830 = 0.6.',['S1','S20',d]],
      ['3. New tape makes the field possible','ITER’s coils use Nb₃Sn, which works up to about 13 T on the conductor. That leaves 5 to 6 T in the plasma. REBCO tape still carries current above 20 T. A model coil proved it in 2021: it reached 20.1 T.',['S1','S3']],
      ['4. The price of being small','The magnetic pressure in the plasma centre is 59 MPa, against 11 MPa in ITER (B² ÷ 2µ₀). At the coils the field is higher, so the push is larger still. The exhaust heat lands on small targets. There is little room for shielding, so neutrons heat the cold coils. SPARC is planned to hold full current for 10 s in a pulse of about 25 s. ITER plans to hold it for 400 s.',['S1','S4',d]]
    ],
    rows:[
      ['Field on axis','SPARC 12.2 T · ITER 5.3 T','S1'],['Major radius','SPARC 1.85 m · ITER 6.2 m','S1'],['Minor radius','SPARC 0.57 m · ITER 2.0 m','S1'],['Plasma current','SPARC 8.7 MA · ITER 15 MA','S1'],
      ['Fusion power, projected','SPARC 140 MW · ITER 500 MW','S1'],['Fusion gain, projected','SPARC 11 · ITER 10','S1'],['Plasma volume, SPARC against ITER','About 2%','S1'],['Same ratio, 2023 paper','1 ÷ 35 = 2.9%','S3'],['Plasma volume, ITER','830 m³','S20'],
      ['Same ratio, from the formula 2π²Ra²κ','23.4 ÷ 906 = 2.6%',d],['Field pressure on axis','SPARC 59 MPa · ITER 11 MPa',d]
    ]
  };

  const LAWSON={
    lead:'A power plant needs hot, dense plasma that keeps its heat. The triple product combines the three in one number. The SPARC point is a projection. No SPARC plasma has been measured.',
    t:[1,100],n:[1e18,1e23],
    curve:{name:'Ignition line, D-T',label:['D-T ignition',2.3,1.7e22],what:'Our own calculation for a clean half and half D-T plasma with equal temperatures and bremsstrahlung losses. Lowest at 3.0 × 10²¹ near 14 keV',tag:d,points:[[4.6,3.64e22],[5,1.64e22],[6,7.55e21],[7,5.26e21],[8,4.24e21],[10,3.35e21],[12,3.04e21],[14,2.95e21],[17,3.04e21],[20,3.28e21],[25,3.9e21],[30,4.74e21],[40,7.03e21],[50,1.02e22],[70,1.94e22],[100,4.22e22]]},
    points:[
      {name:'SPARC, projected',what:'Projection for the 2020 design, not a measurement',t:20,n:6.2e21,tag:'S14',kind:'own',projected:true,at:[8,17,'start']},
      {name:'ITER, projected',what:'Projection, not a measurement',t:20,n:7.4e21,tag:'S14',kind:'ref',projected:true,at:[2,-12,'middle']},
      {name:'TFTR',what:'Measured, 1995, shot 83546, tokamak',t:43,n:7.9e20,tag:'S14',kind:'ref',at:[0,16,'middle']},
      {name:'JET 1997',what:'Measured, shot 42976, D-T, tokamak',t:28,n:4.7e20,tag:'S14',kind:'ref',at:[-8,-4,'end']},
      {name:'JET 2021',what:'Measured, shot 99972, D-T, tokamak',t:11,n:2.2e20,tag:'S14',kind:'ref',at:[-8,4,'end']},
      {name:'EAST',what:'Measured, 2015, shot 56933, tokamak',t:2.1,n:9.6e18,tag:'S14',kind:'ref'},
      {name:'W7-X',what:'Measured, 2017, stellarator',t:3.5,n:6.2e19,tag:'S14',kind:'ref',at:[0,17,'middle']}],
    notes:[
      ['The SPARC point is 4 × 10²⁰ × 20 × 0.77 = 6.2 × 10²¹. It is marked as projected in table I of the 2025 paper, for 2027. The 2021 paper has the same numbers for 2025.',['S14','S15']],
      ['It is an upper value. The authors take the ion density as equal to the electron density, but the design assumes 85% fuel ions, which gives about 5.2 × 10²¹. The mission only asks for a gain above 2.',['S14','S1']],
      ['The point lies above our ignition line, yet the design gain is 11 and not infinite. The point uses values at the hot centre. Most of the plasma is cooler and thinner.',['S1','S14']]
    ]
  };

  const RUN_LEAD='How a pulse is planned to run. SPARC is still being assembled, so nothing here has happened yet. Each button moves the view to the part that does the work.';
  const RUN=[
    {title:'Cool the magnets',text:'Helium at 8 K flows through the field coils. The tape then carries current without loss.',tags:['S12'],go:'part',part:'tf',parts:['tf']},
    {title:'Charge the field coils',text:'18 coils bring the field to 12.2 T in the plasma. The current stays steady during the pulse.',tags:['S1','S9'],go:'example',parts:['tf']},
    {title:'Drive the current',text:'The solenoid and the ring coils change their current. The design gives them 42 Wb of flux to drive 8.7 MA.',tags:['S1'],go:'part',part:'cs',parts:['cs','pf']},
    {title:'Shape the plasma',text:'Ring coils and copper divertor coils form two X-points, one at the top and one at the bottom.',tags:['S1'],go:'part',part:'divCoils',parts:['divCoils','pf']},
    {title:'Heat it',text:'Radio waves near 120 MHz add up to 25 MW. In a D-T pulse, fast helium from fusion should then heat the plasma more than the waves do.',tags:['S1','S5'],go:'part',part:'icrh',parts:['icrh']},
    {title:'Spread the exhaust',text:'The hot lines sweep over the targets about once per second. The tiles store the heat and cool down later.',tags:['S4'],go:'part',part:'divertor',parts:['divertor']}
  ];
  const HISTORY=[
    ['2018','Work on the model coil starts at MIT and Commonwealth Fusion Systems.',['S3']],
    ['September 2020','The physics basis is published: seven papers on the V2 design. This model shows that design.',['S1','S23']],
    ['August to October 2021','Measured result: the model coil is tested. It reaches 20.1 T at 40.5 kA. In the last planned test, a full shutdown from 31.5 kA, one small area in pancake 12 is damaged.',['S3']],
    ['August 2024','Measured result: the model coil for the solenoid is tested. It reaches 5.7 T at 50 kA.',['S21','S13']],
    ['March 2025','Assembly starts in Devens. The cryostat base is the first part in the hall.',['S8']],
    ['October 2025','The first half of the vacuum vessel arrives: 48 tons.',['S7']],
    ['December 2025','The first of the 18 field coils is delivered.',['S9']],
    ['9 April 2026','Both vessel halves and two field coils are in the hall. The owner counts about 75% of the work as done.',['S10']],
    ['5 August 2026','The owner calls SPARC almost 80% complete.',['S25']],
    ['28 August 2026','The owner says that 15 field coils have been tested.',['S13']],
    ['2 November 2026','Newest dated status opened here: “We’re assembling SPARC, and we expect to turn it on next year.”',['S11']]
  ];
  const RUN_NOTES=[
    ['Status checked on 25 December 2026. No source opened here reports a plasma in SPARC. All plasma values on this page are design values or projections.',['S11']],
    ['The first campaign aims for a fusion gain above 1. The owner describes two ways: full field with a simpler plasma, or 8 to 9 T with a better insulated one. A 2024 plan gives the first campaign less than 10 MW of heating and about 8.5 MA.',['S11','S26']]
  ];

  const INSTALL={
    machine:'SPARC',status:'Reference only',rev:'Study R1',date:'2026-12-25',config:'V2 design, 2020',
    note:'The joints and the order of the steps are illustrative. Quantities count what is drawn. No installation procedure was found in the sources opened here.',
    gaps:{
      any:[['Fasteners','Size, grade, number and torque'],['Lifting','Weight, lifting points and clearances'],['Procedure','Approved sequence and acceptance criteria']],
      tf:[['Case','Weld type, filler and inspection'],['Joints','Pancake to pancake joints and their resistance'],['Lifting','Lifting points and allowed tilt'],['Procedure','Approved sequence and acceptance criteria']],
      ports:[['Seal','Seal type, material and replacement rule'],['Fasteners','Thread, grade and torque'],['Acceptance','Leak test and limit']],
      divertor:[['Fasteners','Size, grade, number and torque'],['Remote handling','Tool interfaces and tile fixing points'],['Procedure','Approved sequence and tritium controls']],
      icrh:[['Fasteners','Size, grade, number and torque'],['Feed lines','Connection type and vacuum seal'],['Procedure','Approved sequence and acceptance criteria']]
    }
  };
  const VESSEL_VIEW={label:'Cryostat',parts:['cryostat']};
  const IDENTITY={
    name:'SPARC',model:'V2 · 2020',kind:'Tokamak · in assembly, no plasma yet',place:'Devens, Massachusetts, United States',
    intro:'SPARC is a compact tokamak of Commonwealth Fusion Systems, designed together with MIT. Its goal is to get more fusion power out of a plasma than the heating puts in. This model shows one state: design version V2, published in 2020. Values from later sources carry their date. The machine as built may differ.',
    tags:['S1','S11'],drawing:'-440 -330 880 660',
    line:'SPARC, design version V2 of 2020. In assembly on 2 November 2026.',
    schematic:'Coils, vessel outline and wall surfaces were read off a published cross-section. Everything around the ring, and the ports, supports, cryostat wall and fasteners, is illustrative.'
  };
  const EXAMPLE={part:'tf',button:'Open a field coil'};
  const spec=(id,key)=>PARTS.find(p=>p.id===id).specs.find(r=>r[0]===key);
  const HEADLINE=[['tf','Field on axis, design','Field, design'],['plasma','Major radius, design','Major radius'],['plasma','Fusion gain Q, projected','Gain Q, projected'],['plasma','Fusion power, projected','Power, projected']]
    .map(([id,key,label])=>[label,spec(id,key)[1],spec(id,key)[2]]);
  const HISTORY_TITLE='History and status';
  const HELP=[['Open a field coil','Inspect the toroidal field coils and press Take apart, or use the button in the overview. The arrows beside All go through the steps. Click a plate to read its sheet.']];
  root.MACHINE_DOCS={VESSEL_VIEW,IDENTITY,EXAMPLE,HEADLINE,SIZE,RUN_LEAD,RUN,HISTORY,HISTORY_TITLE,HELP,RUN_NOTES,SOURCES,GROUPS,PARTS,JOINS,ORDER,SUBMAP,SUBDOCS,GLOSSARY,NOT_DRAWN,LAWSON,INSTALL};
})(globalThis);
