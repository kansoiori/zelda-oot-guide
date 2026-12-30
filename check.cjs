const fs=require('fs')
let h=fs.readFileSync('index.html','utf8')
const test=h.replace('<script>',`<script>
const localStorage=(()=>{const db=new Map([['oot-cn-v1','[false,true]'],['oot-cn-collect-v1','["心36"]']]);return {getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)}})()
`).replace('</script>',`
function verify(x){if(!x)throw Error('check failed')}
try{
let visible=()=>labels.filter(x=>!x.closest('[hidden]'))
verify(document.documentElement.scrollWidth<=innerWidth)
verify(new Set(extras.map(x=>x.id)).size===extras.length)
verify(main[1].checked&&get('心36').checked);verify(sideGoals.length===145&&sideGoals.every(Boolean))
verify(main.length===69&&get('装54')&&get('蛛100'))
const navButton=document.querySelector('.jumpQuest')
navButton.closest('details').open=true;navButton.click()
verify(mode==='支'&&!document.querySelector('.quest').hidden)
for(let [i,n] of [[3,100],[4,36],[5,13],[6,91]]){
tabs[i].click();verify(visible().length===n)
}
tabs[1].click();verify(visible().length>100)
const ref=document.querySelector('.quest [data-ref=装54]')
ref.click();verify(get('装54').checked&&document.querySelector('.hint [data-ref=装54]').checked)
get('装54').click();verify(!ref.checked)
get('remain').click();ref.click();verify(ref.closest('label').hidden);get('remain').click()
tabs[3].click();get('蛛1').click();get('remain').click();verify(visible().length===99)
get('remain').click();tabs[2].click();verify(get('蛛1').checked&&visible().length===82)
q.value='莫法';q.oninput();verify(menu.options.length===2)
get('resume').click();verify(!main[0].checked&&get('蛛1').checked)
verify(JSON.parse(localStorage.getItem(side)).includes('装54'))
verify(JSON.parse(localStorage.getItem(key)).length===69)
parent.document.title='PASS '+innerWidth+' '+document.documentElement.scrollWidth+' '+visible().length
}catch(e){parent.document.title='FAIL '+e.stack}
</script>`)
fs.writeFileSync('check.html','<title>pending</title><iframe width="390" height="844" srcdoc="'+test.replaceAll('&','&amp;').replaceAll('"','&quot;')+'"></iframe>')


