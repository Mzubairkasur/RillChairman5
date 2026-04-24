import { api, headers } from "./Api";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { asyncStorageNames } from "./Routes";


export const postApiCallHandler = async (url, data) => {
    let response
    try {
        await fetch(url, {
            method: 'POST',
            headers: headers,
            body: JSON.stringify(data),
        })
            .then(response => response.json())
            .then(async res => {
                // console.log("postApiCallHandler Response >>>>", res)
                response = res
            })
            .catch(error => {
                response = error
                // console.error('postApiCallHandler error:', error);
            });
    } catch (error) {
        response = error
        // console.log('postApiCallHandler catch error:', error);
    }
    return response
}

export const loginHandler = async (userName, password, deviceToken) => {
    if (userName && password) {

        const data = {
            username: userName,
            password: password,
            deviceToken: deviceToken,
        }

        const loginResponse = await postApiCallHandler(api.login, data)

        if (loginResponse?.message === 'Successfully login.') {

            if (loginResponse.role === 'parent') {
                let array = []
                for (let index = 0; index < loginResponse.record.parent_childs.length; index++) {
                    const element = loginResponse.record.parent_childs[index];
                    array.push({
                        ...element,
                        att_percent: await getAttendancePercentage(element)
                    })
                }

                const siblingData = await postApiCallHandler(api.getSibling, {
                    student_id: loginResponse.record.parent_childs[0]?.student_id,
                    brc_id: loginResponse.record.parent_childs[0]?.brc_id,
                    session_id: loginResponse.record.parent_childs[0]?.session_id

                })

                const updatedParentData = {
                    ...loginResponse,
                    record: {
                        ...loginResponse.record,
                        parent_childs: array,
                        sibling: siblingData?.sibling
                    },

                }

                await StoreData(userName, password, updatedParentData.record);

                return updatedParentData

            } else if (loginResponse.role === 'student') {
                const attendancePercentage = await getAttendancePercentage(loginResponse.record)
                const updatedStudentData = {
                    ...loginResponse,
                    record: {
                        ...loginResponse.record,
                        att_percent: attendancePercentage
                    }
                }

                await StoreData(userName, password, updatedStudentData.record);

                return updatedStudentData
            }

        } else {
            return loginResponse
        }

    } else {
        console.log('loginHandler error: userName & password required');
    }
};

export const StoreData = async (userName, password, res) => {
    try {
        const data = {
            userName: userName,
            password: password,
            apiRes: res
        }
        await AsyncStorage.setItem(asyncStorageNames.storeUserData, JSON.stringify(data));
        console.log('Data stored successfully.');
    } catch (error) {
        console.log('Error storing data:', error);
    }
};

const getAttendancePercentage = async (item) => {
    if (item) {
        const response = await postApiCallHandler(api.getAttendenceRecords, {
            student_id: item.student_id,
            brc_id: item.brc_id,
            session_id: item.session_id
        })

        if (response.hasOwnProperty('attresultlist')) {
            let presentCounter = 0;
            let notNullCounter = 0;
            let holidayCounter = 0

            for (const date in response.attresultlist) {
                if (response.attresultlist[date] !== null) {
                    notNullCounter++;

                    if (response.attresultlist[date].att_type === 'Present') {
                        presentCounter++;
                    }

                    if (response.attresultlist[date].att_type === 'Holiday') {
                        holidayCounter++;
                    }
                }
            }

            const totalAcutalDays = notNullCounter - holidayCounter
            const percentage = Math.floor((presentCounter / totalAcutalDays) * 100)
            return percentage.toString()
        }
    }
}