import { useSelector } from 'react-redux';

const useManager = () => {
    const users = useSelector(state => state.dropdown.managerDropdown);
    
    return managerId => {
        const user = users.find(user => managerId === user.value);
        if(user) {
            return user.label;
        }
        return ''    
     };
}
export default useManager;