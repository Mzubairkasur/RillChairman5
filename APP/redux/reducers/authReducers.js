const INITIAL_STATE = {
  chairmanData: null,
};

export default function (state = INITIAL_STATE, action) {
  switch (action.type) {
    case "chairmanData":
      return { ...state, chairmanData: action.payload };

    default:
      return state;
  }
}
