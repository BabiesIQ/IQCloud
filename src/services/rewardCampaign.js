import {useEffect,useState} from 'react';
import {apiRequest} from '@/services/apiClient';
export function useRewardCampaign(){
 const [campaign,setCampaign]=useState(null);
 useEffect(()=>{
  const ctrl=new AbortController();
  apiRequest('/api/v1/referrals/campaign',{signal:ctrl.signal}).then(value=>{if(!ctrl.signal.aborted)setCampaign(value)}).catch(()=>{});
  return()=>ctrl.abort();
 },[]);
 return campaign;
}
