import {useEffect,useRef,useState} from 'react';
import {Link,useLocation} from 'react-router-dom';
import {useLocale} from '@/i18n/LocaleProvider';
import {readCookieConsent,saveCookieConsent} from '@/services/cookieConsent';
import './cookie-consent.css';
export default function CookieConsent(){
 const {t}=useLocale(),location=useLocation();
 const [choice,setChoice]=useState(readCookieConsent),[custom,setCustom]=useState(false),[open,setOpen]=useState(()=>!readCookieConsent());
 const [analytics,setAnalytics]=useState(false),[marketing,setMarketing]=useState(false);
 const ref=useRef(null);
 const admin=location.pathname==='/admin'||location.pathname.startsWith('/admin/');
 useEffect(()=>{
  const edit=()=>{const current=readCookieConsent()||choice;setAnalytics(!!current?.analytics);setMarketing(!!current?.marketing);setCustom(true);setOpen(true)};
  const sync=e=>{if(e.key==='iqcloud:cookie-consent:v1'){const v=readCookieConsent();setChoice(v);setOpen(!v)}};
  window.addEventListener('iqcloud:open-cookie-preferences',edit);window.addEventListener('storage',sync);
  return()=>{window.removeEventListener('iqcloud:open-cookie-preferences',edit);window.removeEventListener('storage',sync)};
 },[choice]);
 useEffect(()=>{
  if(!open||admin||!ref.current)return;
  const element=ref.current;
  const measure=()=>document.documentElement.style.setProperty('--iq-cookie-offset',Math.ceil(element.getBoundingClientRect().height+20)+'px');
  const observer=new ResizeObserver(measure);observer.observe(element);measure();
  return()=>{observer.disconnect();document.documentElement.style.removeProperty('--iq-cookie-offset')};
 },[open,admin]);
 function commit(a,m){setChoice(saveCookieConsent({analytics:a,marketing:m}));setOpen(false);setCustom(false)}
 if(!open||admin)return null;
 return <aside ref={ref} className="iq-cookie-consent" aria-label={t('Cookie preferences')}>
  <div className="flex items-center gap-3"><img src="/assets/privacy-cookie.svg" width="38" height="38" alt=""/><h2 className="text-base font-semibold">{t('Your privacy matters')}</h2></div>
  <p className="mt-2 text-sm leading-6 text-muted-foreground">{t('We use essential cookies and browser storage for security and preferences. Optional analytics and marketing require your permission.')}</p>
  <Link to="/cookie-policy" className="mt-2 inline-block text-xs font-medium text-primary underline">{t('Cookie policy')}</Link>
  {custom&&<div className="mt-3 space-y-2 text-sm"><label className="flex gap-2"><input type="checkbox" checked disabled/>{t('Essential (always active)')}</label><label className="flex gap-2"><input type="checkbox" checked={analytics} onChange={e=>setAnalytics(e.target.checked)}/>{t('Analytics cookies')}</label><label className="flex gap-2"><input type="checkbox" checked={marketing} onChange={e=>setMarketing(e.target.checked)}/>{t('Marketing cookies')}</label><p className="text-xs text-muted-foreground">{t('No optional trackers are currently installed.')}</p></div>}
  <div className="mt-4 grid gap-2 sm:grid-cols-2"><button type="button" className="rounded-lg border px-3 py-2 text-sm font-medium" onClick={()=>commit(false,false)}>{t('Reject optional')}</button><button type="button" className="rounded-lg border px-3 py-2 text-sm font-medium" onClick={()=>commit(true,true)}>{t('Accept all')}</button>{custom?<button className="sm:col-span-2 rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground" onClick={()=>commit(analytics,marketing)}>{t('Save preferences')}</button>:<button className="sm:col-span-2 rounded-lg px-3 py-2 text-sm font-medium text-primary hover:bg-muted" onClick={()=>setCustom(true)}>{t('Customize preferences')}</button>}</div>
 </aside>;
}
