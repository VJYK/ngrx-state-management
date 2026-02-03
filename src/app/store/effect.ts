import { Actions, createEffect, ofType } from '@ngrx/effects';
import { DepartmentService } from '../service/department.service';
import { Injectable, inject } from '@angular/core';
import { departmentLoad, departmentLoadSuccess } from './actions';
import { map, mergeMap } from 'rxjs';
@Injectable()
export class DepartmentEffects {
  actions$ = inject(Actions);

  constructor(private departmentService: DepartmentService) {}

  loadDepartmentEffect = createEffect(() => {
    return this.actions$.pipe(
          ofType(departmentLoad),
          mergeMap(() => this.departmentService
              .getDepartments()
              .pipe(map((departments:any) => departmentLoadSuccess({ departments })))
          )
      );
  });
}
