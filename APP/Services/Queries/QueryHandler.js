import axios from 'axios';
import { headers } from '../../Utils/Api';
import { useQuery } from '@tanstack/react-query';

const QueryHandler = ({
  key,
  url,
  data,
  whenSuccess,
  whenError,
  enabled = true
}) => {
  const fetchData = async () => {
    try {
      const response = await axios.request({
        url,
        data,
        method: 'post', // or 'get', 'put', 'delete', etc.
        headers
      });

      return response.data;
    } catch (error) {
      // Handle network errors, failed requests, etc.
      console.log('error response ==>', JSON.stringify(error.response, null, 4));
      const message =
        error?.response?.data?.message ||
        error?.message
      throw new Error(message);
    }
  };

  const query = useQuery({
    queryKey: [key],
    queryFn: fetchData,
    enabled,
    refetchOnMount: 'always',
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    // staleTime: 5 * 60 * 1000, // 5 minutes
    // cacheTime: 10 * 60 * 1000, // 10 minutes
    // refetchOnMount: false,
    // refetchOnWindowFocus: false,
    onSuccess: (responseData) => {
      // console.log('Data sent successfully:', responseData);
      if (whenSuccess) {
        whenSuccess(responseData)
      }
    },
    onError: (err) => {
      // console.log('Error sending data:', err);
      whenError(err)
    }

  });

  return {
    ...query,
    loading: query.isLoading || query.isFetching,
  };
};

export default QueryHandler;
