import { createAction, props } from '@ngrx/store';
import { Department } from './modal';

export const departmentLoad = createAction('[Department] Load Departments');

export const departmentLoadSuccess = createAction(
  '[Department] Load departments Success',
  props<{ departments: Department[] }>()
);
