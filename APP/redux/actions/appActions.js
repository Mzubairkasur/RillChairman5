export const setMarkasCompleteId = (data) => async (dispatch) => {
    dispatch({type: "MarkasCompleteId" , payload : data})
}

export const setStudentDetail = (data) => async (dispatch) => {
    dispatch({type: "StudentDetail" , payload : data})
}


// export const setToBeShippedData = (data) => async (dispatch) => {
//     dispatch({type: "ToBeShippedData" , payload : data})
// }