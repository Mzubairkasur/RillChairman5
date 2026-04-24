export const setChairmanData = (data) => async (dispatch) => {
  dispatch({ type: "chairmanData", payload: data });
};
