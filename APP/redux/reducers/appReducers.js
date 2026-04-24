const INITIAL_STATE = {
  markasCompleteId: null,
  startDutyData:null,
  StudentDetail:null
};

export default function (state = INITIAL_STATE, action) {
  switch (action.type) {
    case 'StudentDetail':
      return {...state, StudentDetail: action.payload};
    // case 'ToBeShippedData':
    //   return {...state, toBeShippedData: action.payload};
    default:
      return state;
  }
}
