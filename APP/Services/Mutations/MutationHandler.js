import axios from 'axios';
import { headers } from '../../Utils/Api';
import { useMutation } from '@tanstack/react-query';

const MutationHandler = ({
  url,
  whenSuccess,
  whenError
}) => {

  const fetchData = async body => {
    try {
      const response = await axios.request({
        url,
        data: body,
        method: 'post', // or 'get', 'put', 'delete', etc.
        headers
      });

      return response.data;
    } catch (error) {
      // Handle network errors, failed requests, etc.
      console.log(Object.keys(error))
      console.log('error ===>>', JSON.stringify(error.response, null, 2))
      const message =
        error?.response?.data?.message ||
        error?.message
      throw new Error(message);
    }
  };

  return useMutation({
  mutationFn: fetchData,
  onSuccess: (responseData) => {
    whenSuccess(responseData)
  },
  onError: (err) => {
    whenError(err)
  }
});

  return useMutation(fetchData, {
    onSuccess: (responseData) => {
      // console.log('Data sent successfully:', responseData);
      whenSuccess(responseData)
    },
    onError: (err) => {
      // console.log('Error sending data:', err);
      whenError(err)
    }
  });
};

export default MutationHandler;
