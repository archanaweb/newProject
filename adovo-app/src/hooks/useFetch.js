import React, {useEffect} from 'react';
import axios from "../services/axios";
import { BASE_SERVER_URL } from "../constants/constants";

const useFetch = (method, url, payload) => {
    const [data, setData] = React.useState({});
    const [error, setError] = React.useState('');
    const [isLoading, setIsLoading] = React.useState(false);
  
    useEffect(() => {
        const fetchData = async () => {
            try {
                setIsLoading(true);
                const response = await axios({
                    method: method,
                    url: `${BASE_SERVER_URL}${url}`,
                    data: payload
                })
                setData({...response.data});
                setIsLoading(false);
            } catch(error) {
                setIsLoading(false);
                setError(error.response.data.message);
            }
        };
  
      fetchData();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
  
    return { data, isLoading, error };
};

export default useFetch;