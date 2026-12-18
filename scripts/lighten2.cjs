const fs=require('fs');
const files=fs.readdirSync('src/components').filter(f=>/(LocationPage|Malegaon|Nashik|WebDev|SoftwareCompany|ProductDetailPage|ProjectModal|ArticleModal)/.test(f)&&f.endsWith('.jsx')&&!/^(MalegaonSEOSection)/.test(f));
const R=[
 [/text-white\/(\d+)/g,'text-[#4a3c2d]'],
 [/\btext-white\b/g,'text-[#1a110a]'],
 [/\btext-blue-100(\/\d+)?\b/g,'text-[#4a3c2d]'],
 [/\btext-blue-200\b/g,'text-[#655644]'],
 [/\btext-blue-300\b/g,'text-[#8a6420]'],
 [/\btext-sky-(200|300|400)\b/g,'text-[#9a6b17]'],
 [/\btext-slate-(300|400)\b/g,'text-slate-600'],
 [/\btext-slate-100\b/g,'text-slate-800'],
 [/\bbg-(blue-900|blue-950|blue-800|slate-900|slate-950|slate-800)(\/\d+)?\b/g,'bg-white'],
 [/\bbg-\[#(1a110a|140d07|171009|110b06|0e1017|0f1118|271a0f)\](\/\d+)?/g,'bg-white'],
 [/\bbg-white\/(5|10|20)\b/g,'bg-white'],
 [/\bborder-(blue-400|blue-800|blue-900|sky-400|slate-800|slate-700|white)\/(\d+)\b/g,'border-[#b8862b]/25'],
 [/\bborder-(slate-800|slate-700|blue-800|blue-900)\b/g,'border-[#b8862b]/25'],
 [/\bhover:text-white\b/g,'hover:text-[#8a6420]'],
];
for(const n of files){const f='src/components/'+n;let t=fs.readFileSync(f,'utf8');
 t=t.replace(/pt-28 pb-20 bg-\[#1a110a\]/g,'pt-28 pb-20 bg-[#f6efe2]').replace(/fixed inset-0 z-\[99999\] bg-\[#1a110a\]/,'fixed inset-0 z-[99999] bg-[#f6efe2]');
 R.forEach(([re,s])=>t=t.replace(re,s)); t=t.replace(/variant="dark"/g,'variant="light"');
 fs.writeFileSync(f,t);console.log(n);}
