import { Component, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import { departmentLoad } from './store/actions';
import { selectDepartment, selectDepartmentLoading } from './store/selector';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,AsyncPipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'ngrx-ecommerce';

  private store = inject(Store);

  departments$ = this.store.select(selectDepartment);
  loading$ = this.store.select(selectDepartmentLoading)

  ngOnInit(): void {
      this.store.dispatch(departmentLoad());
  }

}
