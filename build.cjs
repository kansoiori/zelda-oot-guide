const fs=require('fs'),read=f=>fs.readFileSync(f+'.src','utf8').trim()
let [head,data]=read('guide').split('<main>')
data=data.trim().replace(/高 → 低[^]*?(?=\r?\n#井底)/,read('water'))
const d={},groups=[],rows=[],counts={}
function group(place,kind,info=''){const g={place,kind,info,items:[]};groups.push(g);return g}
function item(g,type,title,desc=''){
const n=counts[type]=(counts[type]||0)+1
const id=type+n
const t=type==='蛛'?'黄金蜘蛛 '+String(n).padStart(3,'0')+' · '+title:type==='心'?'心之碎片 '+n:title
g.items.push({id,type,t,desc});rows.push(id)
}
let g
for(let l of read('dungeons').split(/\r?\n/)){
if(/^\d/.test(l)){const [i,p]=l.split(' ');d[i]=g=group(p,'迷宫')}
else if(/^[+!~]/.test(l))item(g,'蛛',({'+':'本次可取','!':'以后再来','~':'需稻草人之歌'})[l[0]],l.slice(1))
else {const [info,...list]=l.split('|');g.info=info;for(let t of list)item(g,t.startsWith('心之容器')?'容':t.startsWith('水之小夜曲')?'曲':'装',t)}
}
for(let [f,type] of [['outside','蛛'],['hearts','心'],['extra','装']])for(let l of read(f).split(/\r?\n/)){
const [place,...list]=l.split('｜'),k=place==='乐曲'?'曲':type
const h=group(place,k,place==='乐曲'?'另见冰洞窟的水之小夜曲。按键请打开游戏内曲谱查看。':'')
for(let t of list)item(h,k,k==='装'||k==='曲'?t:'',k==='装'||k==='曲'?'':t)
}
const render=g=>'<article><h3>'+g.place+' <small></small></h3><p>'+g.info+'</p>'+g.items.map(({id,type,t,desc})=>'<label data-k="'+type+'"><input type="checkbox" id="'+id+'"><span><b>'+t+'</b>'+desc+'</span></label>').join('')+'</article>'
const quests=require('./side.cjs')(read,rows)
let n=0,k=0
const notes={3:'首次进城先到药店拿虫瓶，遇软土先放虫，再种豆。',6:'去湖边捡信时，顺路向稻草人博努鲁演奏一段自编旋律，记下它。',8:'拿钩爪后回湖边给博努鲁重奏，确认曲谱已登记。可回多东戈洞窟补最后一只，再去火之神殿。',11:'注意冰洞窟的清单只算洞内，卓拉服要出洞后给王解冻。',15:'训练场是可选挑战，进沙漠前可先跳过。'}
let body=data.split(/\r?\n/).map(l=>{
if(l.startsWith('#'))return (n?'</section>':'')+'<section><h2>'+String(++n).padStart(2,'0')+'　'+l.slice(1)+'</h2>'+(quests.reminders[n]||'')+(notes[n]?'<aside>'+notes[n]+'</aside>':'')+(d[n]?render(d[n]):'')
let [a,b]=l.split('|');if(!b)throw Error(l)
if(a.startsWith('?'))return '<details><summary>'+a.slice(1)+' · 打法</summary>'+b+'</details>'
k++;return '<label data-k="主"><input type="checkbox"><span><b>'+a+'</b>'+b+'</span></label>'
}).join('\n')+'</section>'
for(let h of groups.filter(h=>h.kind!=='迷宫'))body+='<section><h2>'+({蛛:'野外黄金蜘蛛',心:'心之碎片',曲:'陶笛',装:'装备与支线'})[h.kind]+'</h2>'+render(h)+'</section>'
body+=quests.html
if(n!==17||k!==69||counts.蛛!==100||counts.心!==36||counts.容!==8||counts.曲!==13)throw Error(JSON.stringify({counts,n,k}))
const html=head.split('<nav>')[0]+read('ui')+body+read('end')
new Function(html.split('<script>')[1].split('</script>')[0])
fs.writeFileSync('index.html',html)
fs.writeFileSync('guide.txt','\ufeff时之笛 · Switch 2 速查｜少＝少年，成＝成年，夜＝夜间。部分细节参考经典版。\n'+body.replace(/<details class="hint">[^]*?<\/details>/g,"").replace(/<label[^>]*>/g,'\n□ ').replace(/<h[23]>/g,'\n\n◆ ').replace(/<\/(b|summary|h2|h3|p|aside)>/g,'　').replace(/<[^>]*>/g,'').replace(/\n+/g,'\r\n\r\n'))
console.log(counts,k)
