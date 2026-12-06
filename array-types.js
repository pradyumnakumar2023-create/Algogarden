// Keep array input values typed: numbers stay numbers, while text and simple
// JSON values retain their type when operations are animated.
function parseTypedValue(raw){
  const token=String(raw??'').trim();
  if(token.length>=2&&token[0]==='"'&&token[token.length-1]==='"'){
    try{return JSON.parse(token)}catch(_e){return token.slice(1,-1)}
  }
  if(token.length>=2&&token[0]==="'"&&token[token.length-1]==="'")return token.slice(1,-1).replace(/\\(['\\])/g,'$1');
  if(/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(token))return Number(token);
  if(/^true$/i.test(token))return true;
  if(/^false$/i.test(token))return false;
  if(/^null$/i.test(token))return null;
  return token;
}

function parseArrayValues(raw){
  const text=String(raw??'').trim();
  if(!text)return[];
  if(text.startsWith('[')&&text.endsWith(']')){
    try{const parsed=JSON.parse(text);if(Array.isArray(parsed))return parsed.slice(0,64)}catch(_e){}
  }
  const parts=[];let part='',quote='',escaped=false;
  for(const ch of text){
    if(quote){part+=ch;if(escaped)escaped=false;else if(ch==='\\')escaped=true;else if(ch===quote)quote='';continue}
    if((ch==='"'||ch==="'")&&part.trim()===''){quote=ch;part+=ch;continue}
    if(ch===','){parts.push(part);part='';continue}
    part+=ch;
  }
  parts.push(part);
  return parts.map(x=>x.trim()).filter(Boolean).map(parseTypedValue).slice(0,64);
}

function formatArrayValues(values){
  if(values.some(v=>v!==null&&typeof v==='object'))return JSON.stringify(values);
  return values.map(value=>{
    if(typeof value!=='string')return String(value);
    if(!value||value.trim()!==value||/[,"'\\]/.test(value)||/^(?:true|false|null|undefined|[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)$/i.test(value))return JSON.stringify(value);
    return value;
  }).join(', ');
}

function currentArrayValues(){
  const field=byId('values'),raw=field?field.value:formatArrayValues(data);
  return parseArrayValues(raw.trim()?raw:formatArrayValues(data));
}

const numericValuesBeforeMixedArrays=currentNumbers;
currentNumbers=function(){return selected.id==='arrays'?currentArrayValues():numericValuesBeforeMixedArrays()};

const buildFieldsBeforeMixedArrays=buildFields;
buildFields=function(){
  buildFieldsBeforeMixedArrays();
  if(selected.id!=='arrays')return;
  const valuesField=byId('values'),targetField=byId('target'),wizardField=byId('wizardValue');
  if(valuesField){valuesField.type='text';valuesField.value=formatArrayValues(data)}
  if(targetField)targetField.type='text';
  if(wizardField)wizardField.type='text';
  const note=document.querySelector('.array-capacity-note');
  if(note)note.textContent='Insert adds one item. Arrays can mix numbers, text, true/false, and null; quote text containing commas or numbers you want kept as text.';
};

const commitTaskStateBeforeMixedArrays=commitTaskState;
commitTaskState=function(){
  commitTaskStateBeforeMixedArrays();
  if(selected.id==='arrays'&&byId('values'))byId('values').value=formatArrayValues(data);
};

const makeSortAnimationBeforeMixedArrays=makeSortAnimation;
makeSortAnimation=function(){
  if(selected.id==='arrays'&&currentArrayValues().some(value=>typeof value!=='number'||!Number.isFinite(value))){
    steps=[];sortPush('Sorting needs numbers only. Remove text or other types from the array before sorting.',[],[],{done:true});stepIndex=0;showStep();return;
  }
  makeSortAnimationBeforeMixedArrays();
};

buildFields();
