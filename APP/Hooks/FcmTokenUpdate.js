import { useEffect, useState } from 'react';
import axios from 'axios';
import messaging from '@react-native-firebase/messaging';
import { api } from '../Utils/Api';

export const useUpdateFcmToken = (user_id, type) => {
  const [fcmToken, setFcmToken] = useState(null);
  console.log('🚀 ~ useUpdateFcmToken ~ fcmToken:', fcmToken, user_id, type);

  useEffect(() => {
    const fetchFcmToken = async () => {
      try {
        // Get FCM Token from Firebase
        const token = await messaging().getToken();
        if (token) {
          console.log("------token", token);

          setFcmToken(token); // Set token in state
        } else {
          console.error('Failed to fetch FCM token');
        }
      } catch (error) {
        console.error('Error fetching FCM token:', error);
      }
    };

    // Fetch FCM token on component mount or whenever user_id or type changes
    if (user_id && type) {
      fetchFcmToken();
    }
  }, [user_id, type]);

  useEffect(() => {
    const updateFcmToken = async () => {
      if (fcmToken) {
        try {
          // POST request with user_id, type, and FcmToken
          const response = await axios.post(
            api.getUserToken, // Replace with your actual endpoint
            {
              ...(type === 'parent'
                ? { student_sibling_id: user_id } :
                { user_id: user_id }),
              type: type,
              FcmToken: fcmToken,
            },
          );
          const data = response?.data;
          console.log('🚀 ~ updateFcmToken ~ response:', data);
        } catch (error) {
          console.error('Error updating FCM Token:', error);
        }
      }
    };

    // Only call update if FcmToken is available
    if (fcmToken && user_id && type) {
      updateFcmToken();
    }
  }, [fcmToken, user_id, type]); // Trigger this effect when fcmToken, user_id, or type change
};
