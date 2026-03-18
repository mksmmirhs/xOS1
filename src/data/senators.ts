import { Senator } from "@/types";

export const SENATORS: Senator[] = [
  // MAGA/Populist
  { id:"Ted Cruz",           group:"MAGA/Populist",  state:"TX", religion:"Southern Baptist",   tags:["Goldman Sachs","Legal","AIPAC"],                             bio:"Wife Heidi Cruz is Goldman Sachs MD. Former SCOTUS clerk. Strong corporate tax advocate.", connections:["Goldman Sachs","Legal","AIPAC"] },
  { id:"Josh Hawley",        group:"MAGA/Populist",  state:"MO", religion:"Evangelical Presbyterian", tags:["Legal","AIPAC","Religion"],                          bio:"Former law professor; Becket Fund for Religious Liberty. Anti-Big Tech, Big Pharma.", connections:["AIPAC","Legal","Religion"] },
  { id:"Tom Cotton",         group:"MAGA/Populist",  state:"AR", religion:"United Methodist",    tags:["Legal","Defense","McKinsey"],                               bio:"Ex-McKinsey consultant, Army Ranger. Sits on Armed Services. Strong defense hawk.", connections:["Defense","Legal"] },
  { id:"Marco Rubio",        group:"MAGA/Populist",  state:"FL", religion:"Catholic",            tags:["Goldman Sachs","Legal","Defense"],                           bio:"Former lobbyist ties. Backed by tech, defense, fossil fuel industries.", connections:["Goldman Sachs","Defense","Legal"] },
  { id:"Rick Scott",         group:"MAGA/Populist",  state:"FL", religion:"Christian",           tags:["Healthcare","Defense","Oil & Gas"],                          bio:"Former CEO Columbia/HCA. One of wealthiest senators ($166M–$744M). Fossil fuel interests.", connections:["Defense","Oil & Gas"] },
  { id:"Tim Scott",          group:"MAGA/Populist",  state:"SC", religion:"Christian",           tags:["Finance","Insurance"],                                       bio:"Insurance & finance background. Backed by Wall Street. Senate Banking Committee.", connections:["Goldman Sachs"] },
  { id:"Mike Lee",           group:"MAGA/Populist",  state:"UT", religion:"Mormon",              tags:["Legal","Mormon","BlackRock/ESG"],                            bio:"Former SCOTUS clerk for Justice Alito. Chaired Senate Republican Steering Committee.", connections:["Mormon","Legal","BlackRock/ESG"] },
  { id:"Ron Johnson",        group:"MAGA/Populist",  state:"WI", religion:"Lutheran",            tags:["BlackRock/ESG","Manufacturing"],                             bio:"Ex-CEO Pacur (plastics). Publicly attacked BlackRock & State Street for ESG investing.", connections:["BlackRock/ESG"] },
  { id:"JD Vance",           group:"MAGA/Populist",  state:"OH", religion:"Catholic",            tags:["BlackRock/ESG","Venture Capital"],                           bio:"Co-founded Narya Capital; invested in Strive Asset Management (anti-ESG firm). Anti-Big Three.", connections:["BlackRock/ESG"] },
  { id:"John Barrasso",      group:"MAGA/Populist",  state:"WY", religion:"Presbyterian",        tags:["Oil & Gas","Healthcare"],                                    bio:"Orthopedic surgeon. Senate Whip. Huge oil & gas donor base in Wyoming.", connections:["Oil & Gas"] },
  { id:"John Boozman",       group:"MAGA/Populist",  state:"AR", religion:"Christian",           tags:["Agriculture","Defense"],                                     bio:"Former optometrist. Agriculture & Veterans Affairs committees. Defense-aligned donors.", connections:["Defense"] },
  { id:"John Kennedy",       group:"MAGA/Populist",  state:"LA", religion:"Methodist",           tags:["Finance","Legal","Goldman Sachs"],                           bio:"Former Louisiana state treasurer. Law background. Financial sector ties.", connections:["Goldman Sachs","Legal"] },
  { id:"Joni Ernst",         group:"MAGA/Populist",  state:"IA", religion:"Christian",           tags:["Defense","Agriculture"],                                     bio:"Army National Guard veteran. Senate Armed Services Committee. Pro-defense spending.", connections:["Defense"] },
  { id:"Katie Britt",        group:"MAGA/Populist",  state:"AL", religion:"Baptist",             tags:["Legal","Goldman Sachs","Defense"],                           bio:"Former CEO Business Council of Alabama. Strong financial sector & defense backing.", connections:["Goldman Sachs","Defense","Legal"] },
  { id:"Kevin Cramer",       group:"MAGA/Populist",  state:"ND", religion:"Christian",           tags:["Oil & Gas","Agriculture"],                                   bio:"Former energy regulator in North Dakota. Deep ties to oil & gas industry.", connections:["Oil & Gas"] },
  { id:"Steve Daines",       group:"MAGA/Populist",  state:"MT", religion:"Christian",           tags:["Oil & Gas","Technology"],                                    bio:"Former VP at RightNow Technologies. Strong fossil fuel backing in Montana.", connections:["Oil & Gas"] },
  { id:"Deb Fischer",        group:"MAGA/Populist",  state:"NE", religion:"Christian",           tags:["Agriculture","Defense"],                                     bio:"Rancher background. Senate Armed Services. Defense contractor contributions.", connections:["Defense","Agriculture"] },
  { id:"Bill Hagerty",       group:"MAGA/Populist",  state:"TN", religion:"Christian",           tags:["Goldman Sachs","Finance"],                                   bio:"Former US Ambassador to Japan. Investment banking background. Finance sector ties.", connections:["Goldman Sachs"] },
  { id:"Cindy Hyde-Smith",   group:"MAGA/Populist",  state:"MS", religion:"Baptist",             tags:["Agriculture","Oil & Gas"],                                   bio:"Former Mississippi ag commissioner. Strong agriculture & energy donor base.", connections:["Oil & Gas","Agriculture"] },
  { id:"James Lankford",     group:"MAGA/Populist",  state:"OK", religion:"Baptist",             tags:["Oil & Gas","Religion"],                                      bio:"Former Baptist youth ministry director. Oklahoma energy interests.", connections:["Oil & Gas","Religion"] },
  { id:"Roger Marshall",     group:"MAGA/Populist",  state:"KS", religion:"Christian",           tags:["Healthcare","Agriculture"],                                  bio:"Physician (OB/GYN). Agriculture & healthcare tied to Kansas economy.", connections:["Agriculture"] },
  { id:"Markwayne Mullin",   group:"MAGA/Populist",  state:"OK", religion:"Christian",           tags:["Oil & Gas","Small Business"],                                bio:"Owner of Mullin Plumbing. Oklahoma energy ties.", connections:["Oil & Gas"] },
  { id:"Jerry Moran",        group:"MAGA/Populist",  state:"KS", religion:"Baptist",             tags:["Agriculture","Defense","Religion"],                          bio:"Chaired Veterans Affairs. Agriculture & defense aligned.", connections:["Defense","Agriculture","Religion"] },
  { id:"Pete Ricketts",      group:"MAGA/Populist",  state:"NE", religion:"Catholic",            tags:["Finance","Agriculture"],                                     bio:"Former president of TD Ameritrade. Heir to TD Ameritrade fortune. Finance giant.", connections:["Goldman Sachs"] },
  { id:"Mike Rounds",        group:"MAGA/Populist",  state:"SD", religion:"Catholic",            tags:["Finance","Agriculture","Defense"],                           bio:"Former South Dakota governor. Insurance & banking committee. Defense ties.", connections:["Defense"] },
  { id:"Eric Schmitt",       group:"MAGA/Populist",  state:"MO", religion:"Christian",           tags:["Legal","BlackRock/ESG"],                                     bio:"Former MO Attorney General. Launched lawsuits against ESG mandates. Anti-BlackRock stance.", connections:["BlackRock/ESG","Legal"] },
  { id:"Dan Sullivan",       group:"MAGA/Populist",  state:"AK", religion:"Catholic",            tags:["Defense","Oil & Gas","Legal"],                               bio:"Marine Reserve Colonel. Senate Armed Services. Alaska oil & gas champion.", connections:["Defense","Oil & Gas","Legal"] },
  { id:"Tommy Tuberville",   group:"MAGA/Populist",  state:"AL", religion:"Methodist",           tags:["Defense","Religion"],                                        bio:"Ex-football coach. Senate Armed Services. Blocked military appointments over abortion policy.", connections:["Defense"] },
  { id:"Ted Budd",           group:"MAGA/Populist",  state:"NC", religion:"Christian",           tags:["Finance","Small Business"],                                  bio:"Gun shop owner. House Financial Services background.", connections:["Goldman Sachs"] },
  { id:"Thom Tillis",        group:"MAGA/Populist",  state:"NC", religion:"Baptist",             tags:["Legal","Finance","Defense"],                                 bio:"Former NC House Speaker. Banking & finance tied. Judiciary Committee.", connections:["Legal","Defense"] },

  // Establishment Leadership
  { id:"Mitch McConnell",    group:"Establishment",  state:"KY", religion:"Baptist",             tags:["Defense","Finance","Goldman Sachs"],                         bio:"Wife Elaine Chao (shipping/logistics). Tobacco & defense corporate fundraiser. Citizens United champion.", connections:["Goldman Sachs","Defense"] },
  { id:"John Thune",         group:"Establishment",  state:"SD", religion:"Christian",           tags:["Agriculture","Finance"],                                     bio:"Senate Majority Leader. Agriculture & financial sector ties.", connections:["Goldman Sachs"] },
  { id:"John Cornyn",        group:"Establishment",  state:"TX", religion:"Baptist",             tags:["Oil & Gas","Defense","Legal"],                               bio:"Former TX AG. Armed Services & Intel committees. Oil & gas + defense.", connections:["Oil & Gas","Defense","Legal"] },
  { id:"Chuck Grassley",     group:"Establishment",  state:"IA", religion:"Baptist",             tags:["Agriculture","Religion"],                                    bio:"Family farmer in Butler County. Taxpayer watchdog. 90-year-old Senate veteran.", connections:["Agriculture","Religion"] },
  { id:"Shelley Moore Capito",group:"Establishment", state:"WV", religion:"Presbyterian",        tags:["Oil & Gas","Finance"],                                       bio:"Daughter of WV Gov Arch Moore. Coal & energy state. Senate Appropriations.", connections:["Oil & Gas"] },
  { id:"Marsha Blackburn",   group:"Establishment",  state:"TN", religion:"Christian",           tags:["Defense","Technology","BlackRock/ESG"],                      bio:"Strong tech critic. Defense-aligned donors. Anti-ESG positions.", connections:["Defense","BlackRock/ESG"] },
  { id:"Lindsey Graham",     group:"Establishment",  state:"SC", religion:"Southern Baptist",    tags:["Defense","AIPAC","Goldman Sachs"],                           bio:"Personally invested in Vanguard funds. Close ties to defense industry. Strong Israel advocate.", connections:["Goldman Sachs","AIPAC","Defense"] },
  { id:"Todd Young",         group:"Establishment",  state:"IN", religion:"Christian",           tags:["Defense","Technology","Legal"],                              bio:"Marine Corps veteran. Bipartisan CHIPS Act sponsor (Intel). Defense & tech alignment.", connections:["Defense","Legal"] },
  { id:"Bill Cassidy",       group:"Establishment",  state:"LA", religion:"Catholic",            tags:["Healthcare","Finance"],                                      bio:"Physician. Voted to convict Trump in 2nd impeachment. Healthcare & finance sector ties.", connections:["Goldman Sachs"] },

  // Moderate/Bipartisan
  { id:"Susan Collins",      group:"Moderate",       state:"ME", religion:"Catholic",            tags:["Finance","Goldman Sachs","Legal"],                           bio:"Husband Thomas Daffron was lobbyist. Blackstone private equity contributions. Swing-vote centrist.", connections:["Goldman Sachs","Legal"] },
  { id:"Lisa Murkowski",     group:"Moderate",       state:"AK", religion:"Catholic",            tags:["Oil & Gas","Legal"],                                         bio:"Alaska oil & gas champion. Key bipartisan swing vote. Endorsed Nikki Haley.", connections:["Oil & Gas","Legal"] },
  { id:"Mitt Romney",        group:"Moderate",       state:"UT", religion:"Mormon",              tags:["Finance","Mormon","Goldman Sachs"],                          bio:"Co-founder Bain Capital. Mormon church ties (like Mike Crapo, Mike Lee). Finance giant.", connections:["Goldman Sachs","Finance","Mormon"] },
  { id:"Rob Portman",        group:"Moderate",       state:"OH", religion:"Methodist",           tags:["Finance","Legal","Defense"],                                 bio:"Former US Trade Rep & OMB Director. Bipartisan defense & finance. Retired 2023.", connections:["Defense","Legal"] },
  { id:"Ben Sasse",          group:"Moderate",       state:"NE", religion:"Christian",           tags:["Legal","Agriculture"],                                       bio:"Former Univ of Florida president. Anti-Trump stance. Traditional conservatism.", connections:["Legal"] },

  // Financial/Wall Street
  { id:"Pat Toomey",         group:"Financial",      state:"PA", religion:"Catholic",            tags:["Finance","Goldman Sachs","BlackRock/ESG"],                   bio:"Former Senate Banking Committee Chair. Wall Street background. Finance-allied. Retired 2023.", connections:["Goldman Sachs","BlackRock/ESG"] },
  { id:"Mike Crapo",         group:"Financial",      state:"ID", religion:"Mormon",              tags:["Finance","BlackRock/ESG","Mormon","Goldman Sachs"],          bio:"Former Senate Banking Committee Chair. Released 'Big Three' report targeting BlackRock/Vanguard/State Street. Mormon.", connections:["Goldman Sachs","BlackRock/ESG","Mormon"] },
  { id:"Richard Burr",       group:"Financial",      state:"NC", religion:"Baptist",             tags:["Finance","Healthcare","Goldman Sachs"],                      bio:"Senate Intelligence Committee Chairman. Financial sector deep ties. Healthcare-linked.", connections:["Goldman Sachs"] },
  { id:"Richard Shelby",     group:"Financial",      state:"AL", religion:"Baptist",             tags:["Finance","Goldman Sachs","Defense"],                         bio:"Longest-serving appropriator. Banking Committee. Goldman Sachs & defense contractor donors.", connections:["Goldman Sachs","Defense"] },
  { id:"Roy Blunt",          group:"Financial",      state:"MO", religion:"Baptist",             tags:["Finance","Goldman Sachs"],                                   bio:"Post-Senate joined HB Strategies lobbying firm. Republican leadership. Finance & corporate ties.", connections:["Goldman Sachs"] },

  // Democrat
  { id:"John Fetterman",     group:"Democrat",       state:"PA", religion:"Jewish/Catholic",     tags:["AIPAC","Finance","Legal"],                                   bio:"Former Chubb insurance; 1712 Designs business. AIPAC donor. Advocate to ban stock trading by Congress.", connections:["AIPAC"] },
];

export const GROUP_COLORS: Record<string, string> = {
  "MAGA/Populist":   "#e74c3c",
  "Establishment":   "#f39c12",
  "Moderate":        "#2ecc71",
  "Financial":       "#9b59b6",
  "Democrat":        "#3498db"
};

export const CONNECTION_TYPES: Record<string, { color: string, width: number }> = {
  "Goldman Sachs": { color:"#f1c40f", width:2.5 },
  "BlackRock/ESG": { color:"#e74c3c", width:2.5 },
  "AIPAC":         { color:"#2ecc71", width:2 },
  "Defense":       { color:"#3498db", width:2 },
  "Oil & Gas":     { color:"#e67e22", width:2 },
  "Religion":      { color:"#9b59b6", width:1.5 },
  "Mormon":        { color:"#95a5a6", width:2 },
  "Legal":         { color:"#fd79a8", width:1.5 },
  "Agriculture":   { color:"#27ae60", width:1.5 },
  "State":         { color:"#1abc9c", width:1.5 },
};
