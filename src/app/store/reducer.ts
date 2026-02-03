import { createReducer, on } from "@ngrx/store";
import { Department } from "./modal";
import { departmentLoad, departmentLoadSuccess } from "./actions";

export interface DepartmentState{
    departments:Department[];
    loading:boolean;
}

export const initialState:DepartmentState ={
    departments:[],
    loading:false
} 

export const departmentreducer = createReducer(
    initialState,
    on(departmentLoad,state=>({...state,loading:true})),
    on(departmentLoadSuccess,(state,{departments})=>({...state,departments:departments,loading:false}))
)

