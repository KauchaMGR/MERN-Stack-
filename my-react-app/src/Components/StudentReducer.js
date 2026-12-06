
//define initial state
export const  initialState={
    students:[
        {id:1, name:'dipen'},
        {id:2, name:'sagar'},
        {id:3, name:'john'}
    ],
    loadding:false,
    error:null
}

// implment the reducer funnction for the student state
export function StudentReducer(state, action){
    switch(action.type){
        case 'ADD_STUDENT':
            return{
                ...state,
                students:[...state.students, action.payload]
            };
             case "DELETE_STUDENT":
      return {
        ...state,
        students: state.students.filter(
          student => student.id !== action.payload
        )
      };

    case "FETCH_START":
      return {
        ...state,
        loading: true,
        error: null
      };

    case "FETCH_SUCCESS":
      return {
        ...state,
        loading: false,
        students: action.payload
      };

    case "FETCH_ERROR":
      return {
        ...state,
        loading: false,
        error: action.payload
      };

    default:
      return state;
    }
}