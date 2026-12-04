import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLocale } from '@/i18n/LocaleProvider';
import { apiRequest } from '@/services/apiClient';
import GrowthPanel from '@/components/GrowthPanel';

export default function ReferralOverview() {
 const {t}=useLocale();
 const navigate=useNavigate();
 const [data,setData]=useState(null);
 const [error,setError]=useState('');
 const [copied,setCopied]=useState(false);
 useEffect(()=>{
  const ctrl=new AbortController();
  apiRequest('/api/v1/referrals',{signal:ctrl.signal}).then(setData).catch(e=>{
   if(ctrl.signal.aborted)return;
   if(e.status===401){navigate('/login?next=%2Fdashboard%2Frewards',{replace:true});return;}
   setError('Referral statistics unavailable');
  });
  return()=>ctrl.abort();
 },[navigate]);
 async function copy() {
  try{await navigator.clipboard.writeText(data.link);setCopied(true);}catch{setCopied(false);}
 }
 return <main className="mx-auto max-w-4xl space-y-5 px-5 py-12">
  <Link className="text-sm text-muted-foreground" to="/dashboard">{t('Dashboard')}</Link>
  <div className="flex items-center gap-4"><img src="/assets/referral-gift.svg" width="64" height="64" alt="" aria-hidden="true"/><div><h1 className="text-2xl font-semibold">{t('Referral program')}</h1><p className="text-sm text-muted-foreground">{t('Referral program preview')}</p></div></div>
  {!data&&!error&&<p role="status">{t('Loading…')}</p>}
  {error&&<p role="alert" className="text-amber-600">{t(error)}</p>}
  {data&&<>
   <p className="rounded-xl border p-4 text-sm">{t('Referral tracking is available. Discounts and rewards are not active yet.')}</p>
   <div className="rounded-xl border p-4">
    <label htmlFor="referral-link" className="text-sm font-medium">{t('Your referral link')}</label>
    <div className="mt-2 flex flex-wrap gap-2"><input id="referral-link" readOnly value={data.link} className="min-w-0 flex-1 rounded-lg border bg-background px-3 py-2 text-sm" onFocus={e=>e.target.select()}/><button type="button" onClick={copy} className="rounded-lg bg-primary px-3 py-2 text-sm text-primary-foreground">{t(copied?'Copied':'Copy')}</button></div>
   </div>
   <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
    {[[t('Verified signups'),data.invited],[t('Payments pending review'),data.paymentCandidates],[t('Approved referrals'),data.approvedReferrals]].map(([label,value])=><div key={label} className="rounded-xl border p-4"><div className="text-sm text-muted-foreground">{label}</div><div className="mt-2 text-2xl font-semibold tabular-nums">{value}</div></div>)}
   </div>
   <h2 className="text-lg font-semibold">{t('Planned reward milestones')}</h2>
   <div className="grid gap-3 sm:grid-cols-2">{data.tiers.map(tier=><div key={tier.referrals} className="rounded-xl border p-4"><p className="font-medium">{tier.ram} GB RAM · {tier.cpu} vCPU</p><p className="text-sm text-muted-foreground">{tier.referrals} {t('Approved referrals')} · {tier.days} {t('Days')}</p></div>)}</div>
   <GrowthPanel/>
  </>}
 </main>;
}
