module.exports=function(read,known){
const tasks=[], reminders={}, keys=new Set(known), refs=new Set(), at={}
let g
for(const f of ['quests','explore'])for(const line of read(f).split(/\r?\n/)){
 if(!line.trim())continue
 const [left,desc]=line.split('｜')
 const [code,...text]=left.split(' '),title=text.join(' ')
 if(!desc||!title)throw Error(line)
 if(code.startsWith('#')){
   g={chapter:+code.slice(1),title,desc,rows:[]}
   tasks.push(g); continue
 }
 let id=code
 if(code==='-'){
   id='支'+(f==='quests'?'Q':'E')+tasks.length+'-'+g.rows.length
   keys.add(id)
   if(title.includes('读暗号'))at['@密码']=id
   if(title.includes('查空箱'))at['@空箱']=id
 }else if(code.startsWith('@'))id=at[code]
 if(!keys.has(id))throw Error(line)
 refs.add(id)
 g.rows.push({id,title,desc,original:code==='-'})
}
const byChapter={3:'先救塔隆，再到牧场学曲领瓶。',4:'骷髅面具先去森林舞台，再卖给骷髅小子。',5:'拿炸弹袋后再去炸洞、上山、玩保龄球。',6:'湖边录曲，沿路放虫和种豆。成年再查豆苗。',7:'带炸弹去卓拉泉找大妖精。',8:'成年先学风暴之歌、去湖边重奏，再查两条碎片提示。',9:'拿弓后可骑马抓大幽灵，出神殿前查三楼笔记。',10:'巨锤房查笔记，出门锤岩扩魔力。',11:'查指南针附近笔记，带蓝火解冻卓拉王再送药。',12:'一层西侧灰砖房查笔记，过关后到湖心射日。',13:'回少年时代补领两枚平原碎片，拿镜后去宝箱店。',14:'回牧场挑战障碍赛，带空瓶找牛。',15:'取得通行证后骑射，训练场可等银手套。',16:'少年种豆，成年举柱探洞。',17:'拿金手套后先回城外强化防御。'}
const extra={5:['装58','装59'],7:['装60'],8:['曲13','装41','心11'],9:['17 森林'],10:['装61','18 火之'],11:['19 冰洞'],12:['20 水之','装47'],13:['21 井底','心3','心4','心27','心28'],15:['成年·格鲁德要塞'],16:['16 沙漠','沙漠巨像神殿外'],17:['装27']}
const selected={3:['装53','装54','曲3'],4:['装55','装70','装79'],5:['装65','装66','心7'],6:['少年录曲','心9','墓地西边','多东戈洞窟入口','海利亚湖研究所旁'],8:['装45','曲7','城门东侧','西边红崖'],9:['装57'],11:['装86','装89'],13:['心8','心16'],14:['成年·赢取'],15:['心35','装68'],16:['装29']}
const label=(r,orig)=>'<label data-k="支"><input type="checkbox" '+(orig&&r.original?'id':'data-ref')+'="'+r.id+'"><span><b>'+r.title+'</b>'+r.desc+'</span></label>'
const all=tasks.flatMap(t=>t.rows)
all.push({id:'装47',title:'火箭',desc:'水之神殿后在湖心石板上向初升太阳射箭，去对岸拾取。'})
for(const [i,tip] of Object.entries(byChapter)){
 const rows=[...(selected[i]||[]),...(extra[i]||[])].map(s=>{const r=all.find(r=>r.id===s||r.title.startsWith(s));if(!r)throw Error(s);return r})
 reminders[i]='<details class="hint"><summary>支线提醒 · '+tip+'</summary>'+rows.map(r=>label(r,false)).join('')+'</details>'
}
tasks.sort((a,b)=>a.chapter-b.chapter)
for(const [i,entry] of Object.entries(reminders)){
 const targets=tasks.map((t,j)=>t.chapter===+i?'<button class="jumpQuest" data-go="'+j+'">'+t.title+' ›</button>':'').join('')
 reminders[i]=entry.replace('</details>',targets+'</details>')
}
const html=tasks.map(t=>'<section class="quest"><h2>支线任务 · 第 '+t.chapter+' 章起</h2><article><h3>'+t.title+' <small></small></h3><p>'+t.desc+'</p>'+t.rows.map(r=>label(r,true)).join('')+'</article></section>').join('')
console.log(tasks.length,'groups',refs.size,'unique side goals')
return {html,reminders}
}

