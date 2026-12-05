(function(){
"use strict";
const {t}=window.DOTA_LOCALE;
const options=[t('Правда','True'),t('Ложь','False')];
const key=text=>text.trim().toLowerCase();
const sentence=text=>/[.!?]$/.test(text)?text:text+'.';
function defaultStatement(prompt,answer){
 return prompt+' '+t('Предложенный ответ: ','Proposed answer: ')+sentence(answer);
}
function decoys(q){
 return q.options.filter(a=>typeof a==='string'&&a.trim()&&key(a)!==key(q.answer));
}
function makeParty(){
 const source=window.DOTA_STANDARD_QUIZ?.makeParty()??[];
 // Use the same questions as Standard, and independently balance true and false answers.
 const canBeFalse=source.map((q,i)=>({i,wrong:decoys(q)})).filter(({wrong})=>wrong.length);
 for(let i=canBeFalse.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));[canBeFalse[i],canBeFalse[j]]=[canBeFalse[j],canBeFalse[i]];
 }
 const falseCount=Math.floor(source.length/2)+(source.length%2&&Math.random()<.5?1:0);
 const falseAnswers=new Map(canBeFalse.slice(0,falseCount).map(({i,wrong})=>[i,wrong[Math.floor(Math.random()*wrong.length)]]));
 return source.map((q,i)=>{
  const isTrue=!falseAnswers.has(i), proposed=falseAnswers.get(i)??q.answer;
  const asStatement=q.statement??(a=>defaultStatement(q.prompt,a));
  const prompt=sentence(asStatement(proposed));
  const clue=q.statementClue
   ?sentence(q.statementClue(proposed))
   :q.clue?defaultStatement(q.clue,proposed):prompt;
  const fact=sentence(asStatement(q.answer));
  return {
   type:q.type,subject:q.subject,kind:q.kind,image:q.image,innate:q.innate,orbsVisual:q.orbsVisual,label:q.label,
   prompt,clue,options:[...options],answer:options[isTrue?0:1],isTrue,
   explanation:q.type==='comparePrice'?q.explanation:isTrue?(q.explanation||fact):fact
  };
 });
}
window.DOTA_TRUE_FALSE={makeParty};
})();
