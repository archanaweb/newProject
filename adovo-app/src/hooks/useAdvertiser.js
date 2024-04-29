import { useSelector } from 'react-redux';

const useAdvertiser = () => {
    const advertisers = useSelector(state => state.advertiser.dropdownAdvertisers);
    return advertiserId => {
        const advertiser = advertisers.find(advertiser => advertiserId === advertiser.value);
        if(advertiser) {
            return advertiser.label;
        }
        return ''    
     };
}
export default useAdvertiser;