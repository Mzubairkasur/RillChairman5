import { useEffect } from 'react';
import axios from 'axios';
import { api } from '../Utils/Api';

export const useCheckUserStatus = (
  id,
  type,
  setShowLogoutModal,
  handleLogout,
) => {
  useEffect(() => {
    const checkStatus = async () => {
      try {
        const response = await axios.get(
          `${api.getUser}?user_id=${id}&type=${type}`,
        );
        const status = response?.data;
        console.log('🚀 ~ checkStatus ~ status@@@@@:@@@@', status);
        console.log(
          '🚀 ~ checkStatus ~ status:',
          status?.student_login?.is_active,
        );

        if (status?.student_login?.is_active === 'yes') {
          console.log('User is active, stay logged in.');
        } else {
          console.log('User is inactive, show alert...');
          // setShowLogoutModal(true);
        }
      } catch (error) {
        console.error('Error checking user status:', error);
      }
    };

    if (id) {
      checkStatus();
    }
  }, [id, setShowLogoutModal, handleLogout]);
};
