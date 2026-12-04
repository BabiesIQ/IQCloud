import {Link} from 'react-router-dom';
import {useLocale} from '@/i18n/LocaleProvider';
import './rewards-gift.css';
import {useRewardCampaign} from '@/services/rewardCampaign';

export default function RewardsGiftLauncher(){
 const {t}=useLocale();
 const campaign=useRewardCampaign();
 return <Link to="/rewards" className="iq-rewards-gift" data-no-reveal aria-label={t('Explore free VPS rewards preview')}>
  <span className="iq-rewards-gift-inner">
   <img className="iq-rewards-gift-icon" src="/assets/referral-gift.svg" width="28" height="28" alt=""/>
   <span className="iq-rewards-gift-label">{t('Free VPS rewards')}</span>
   <span className="iq-rewards-gift-status">{t(campaign?.enabled?'Claim rewards':'Coming soon')}</span>
   <span className="iq-rewards-gift-discount">{t('10% first-purchase referral discount')}</span>
   <svg className="iq-rewards-gift-arrow" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>
  </span>
 </Link>;
}
