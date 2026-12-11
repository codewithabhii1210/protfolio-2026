import {useEffect,useRef,useState} from 'react';import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';import Counter from '../components/Counter';import {CONFIG} from '../config';
gsap.registerPlugin(ScrollTrigger);
const WEEKS=20; // 20 weeks x 7 days, column-major like GitHub's own calendar
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
// Layout-only fallback (first N cells lit) used until /api/contributions answers, or forever if it never does.
const fallbackCells=()=>Array.from({length:WEEKS*7},(_,i)=>({level:i<CONFIG.streakDays?4:0,blank:false}));
// Turns the flat date->level list into 20 Sunday-first columns ending today.
function buildGrid(days){
 const map=new Map(days.map(d=>[d.date,d.level]));
 const today=new Date();today.setHours(0,0,0,0);
 const start=new Date(today);start.setDate(start.getDate()-(WEEKS*7-1));
 while(start.getDay()!==0)start.setDate(start.getDate()+1); // align the first column to Sunday
 const cells=[];
 for(let w=0;w<WEEKS;w++)for(let d=0;d<7;d++){
  const dt=new Date(start);dt.setDate(start.getDate()+w*7+d);
  cells.push(dt>today?{blank:true}:{level:map.get(iso(dt))??0,blank:false});
 }
 return cells;
}
export default function Journey(){
 const r=useRef(),[cells,setCells]=useState(fallbackCells),[total,setTotal]=useState(null);
 useEffect(()=>{let alive=true;
  fetch('/api/contributions').then(x=>x.ok?x.json():Promise.reject()).then(d=>{
   if(alive&&Array.isArray(d.days)&&d.days.length){setCells(buildGrid(d.days));setTotal(d.total);}
  }).catch(()=>{}); // network error, rate limit, parse failure -> keep the fallback
  return()=>{alive=false};
 },[]);
 useEffect(()=>{const c=gsap.context(()=>gsap.from('.cell',{opacity:0,scale:0,stagger:{each:.008},duration:.4,scrollTrigger:{trigger:'.heat',start:'top 85%',once:true}}),r);return()=>c.revert();},[cells]);
 const live=total!=null;
 return(<section id="journey" ref={r} className="sec"><h2 className="big" data-reveal>{CONFIG.problemsSolved}+ Problems Solved.</h2>
 <div className="stats"><Counter to={CONFIG.problemsSolved} suffix="+" label="Problems Solved"/><Counter to={CONFIG.streakDays} suffix="-Day" label="LeetCode Streak"/>{live&&<div className="stat" data-reveal><b>{total}</b><small>GitHub Contributions</small></div>}</div>
 <div className="heat" role="img" aria-label={live?`GitHub contribution calendar for the last ${WEEKS} weeks`:`Visualization of a ${CONFIG.streakDays}-day streak`}>{cells.map((c,i)=><span key={i} className={'cell'+(c.blank?' blank':c.level>0?' l'+c.level:'')}/>)}</div>
 <p className="note" data-reveal>{live?`Live GitHub contribution calendar — last ${WEEKS} weeks. ${total} contributions in the last year.`:`Illustrative visualization of a ${CONFIG.streakDays}-day streak. Not actual per-day data.`}</p><p className="lead acc" data-reveal>Consistency &gt; Motivation.</p></section>);
}
