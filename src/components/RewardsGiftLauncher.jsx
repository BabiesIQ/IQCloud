import {useEffect,useState,useRef} from 'react';
import {Link} from 'react-router-dom';
import {useLocale} from '@/i18n/LocaleProvider';
import './rewards-gift.css';

// Homepage only; no request, timers, or external animation dependency.
export default function RewardsGiftLauncher(){
 const {t,language}=useLocale();
 const ref=useRef(null);
 const [side,setSide]=useState('end');
 const [hidden,setHidden]=useState(false);
 useEffect(()=>{
  let frame=0;
  let observed;
  const observer=new MutationObserver(schedule);
  function update(){
   frame=0;
   const dock=document.querySelector('.iq-support-dock');
   if(dock!==observed){
    observer.disconnect();observed=dock;
    if(dock)observer.observe(dock,{attributes:true,attributeFilter:['class','style']});
   }
   const r=dock?.getBoundingClientRect();
   const rtl=document.documentElement.dir==='rtl';
   const inBottom=!!r&&r.bottom>=window.innerHeight-132;
   const inEnd=!!r&&(rtl?r.left<180:r.right>window.innerWidth-180);
   setSide(inBottom&&inEnd?'start':'end');
   setHidden(!!dock?.classList.contains('is-open'));
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(update)}
  // The support launcher is mounted after the shell.
  const rootObserver=new MutationObserver(()=>{if(!observed)schedule()});
  rootObserver.observe(document.getElementById('root')||document.body,{childList:true,subtree:true});
  update();
  window.addEventListener('resize',schedule);
  return()=>{observer.disconnect();rootObserver.disconnect();window.removeEventListener('resize',schedule);if(frame)cancelAnimationFrame(frame)};
 },[language]);
 return <Link ref={ref} to="/rewards" hidden={hidden} className={'iq-rewards-gift iq-rewards-gift--'+side} aria-label={t('Explore free VPS rewards preview')}>
  <span className="iq-rewards-gift-icon"><img src="/assets/referral-gift.svg" width="44" height="44" alt=""/></span>
  <span className="iq-rewards-gift-label">{t('Free VPS rewards')}<small>{t('Coming soon')}</small></span>
 </Link>;
}
