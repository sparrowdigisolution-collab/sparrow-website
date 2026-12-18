const fs=require('fs');
const secBg={LocationSection:'#fbf7ef',MalegaonSEOSection:'#f6efe2',TrustSection:'#efe4cd',FeaturedWork:'#fbf7ef',ProjectsShowcase:'#fbf7ef',FeaturedSolutions:'#fbf7ef',HowWeWork:'#f6efe2',ImpactSection:'#efe4cd',InsightsSection:'#fbf7ef',FinalCTA:'#efe4cd',Footer:'#efe4cd',Navbar:'#f6efe2'};
const R=[
 [/text-white\/(\d+)/g,'text-[#4a3c2d]'],
 [/\btext-white\b/g,'text-[#1a110a]'],
 [/\btext-blue-100(\/\d+)?\b/g,'text-[#4a3c2d]'],
 [/\btext-blue-200\b/g,'text-[#655644]'],
 [/\btext-blue-300\b/g,'text-[#8a6420]'],
 [/\btext-sky-(200|300|400)\b/g,'text-[#9a6b17]'],
 [/\btext-slate-300\b/g,'text-slate-600'],
 [/\btext-slate-400\b/g,'text-slate-600'],
 [/\btext-slate-100\b/g,'text-slate-800'],
 [/\bbg-(blue-900|blue-950|blue-800|slate-900|slate-950|slate-800)(\/\d+)?\b/g,'bg-white'],
 [/\bbg-\[#(1a110a|140d07|171009|110b06|0e1017|0f1118)\](\/\d+)?/g,'bg-white'],
 [/\bbg-white\/(5|10|20)\b/g,'bg-white'],
 [/\bborder-(blue-400|blue-800|blue-900|sky-400|slate-800|slate-700|white)\/(\d+)\b/g,'border-[#b8862b]/25'],
 [/\bborder-(slate-800|slate-700|blue-800|blue-900)\b/g,'border-[#b8862b]/25'],
 [/\bhover:bg-white\/(10|20)\b/g,'hover:bg-[#faf5ec]'],
 [/\bhover:text-white\b/g,'hover:text-[#8a6420]'],
];
for(const [n,bg] of Object.entries(secBg)){
  const f=`src/components/${n}.jsx`;let t=fs.readFileSync(f,'utf8');
  t=t.replace(/(<(?:section|footer|header)[^>]*?className="[^"]*?)(bg-gradient-to-b from-\[#[0-9a-f]{6}\] via-\[#[0-9a-f]{6}\] to-\[#[0-9a-f]{6}\]|bg-\[#[0-9a-fA-F]{6}\](?:\/\d+)?)/,(m,a)=>a+'__SEC__');
  R.forEach(([re,s])=>t=t.replace(re,s));
  t=t.replace('__SEC__',`bg-[${bg}]`);
  if(n==='Footer'||n==='Navbar') t=t.replace(/variant="dark"/g,'variant="light"');
  fs.writeFileSync(f,t);
}
