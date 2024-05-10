import countries from '../services/country';

const useCountry = () => {
    return  countryCode => {
        const matchedCountry = countries.find(country => country.value === countryCode);
        if(matchedCountry) {
            return matchedCountry.label;
        }
        return ''    
     };
}
export default useCountry;