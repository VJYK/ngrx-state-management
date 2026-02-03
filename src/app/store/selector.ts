import { createFeatureSelector, createSelector } from "@ngrx/store";
import { DepartmentState } from "./reducer";

export const selectDepartmentState = createFeatureSelector<DepartmentState>('departments');

export const selectDepartment =  createSelector(selectDepartmentState,state=>state.departments);
export const selectDepartmentLoading =  createSelector(selectDepartmentState,state=>state.loading);