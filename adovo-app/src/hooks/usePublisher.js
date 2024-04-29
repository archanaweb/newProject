import { useSelector } from 'react-redux';

const usePublisher = () => {
    const publishers = useSelector(state => state.publisher.dropdownPublishers);
    return publisherId => {
        const publisher = publishers.find(publisher => publisherId === publisher.value);
        if(publisher) {
            return publisher.label;
        }
        return ''    
     };
}
export default usePublisher;