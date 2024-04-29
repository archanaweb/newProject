import { useSelector } from 'react-redux';

const useCampaign = () => {
    const campaigns = useSelector(state => state.campaign.dropdownCampaigns);
    return campaignId => {
        const campaign = campaigns.find(campaign => campaignId === campaign.value);
        if(campaign) {
            return campaign.label;
        }
        return ''    
     };
}
export default useCampaign;