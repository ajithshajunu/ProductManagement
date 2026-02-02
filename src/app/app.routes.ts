import { Routes } from '@angular/router';
import { Form } from './components/form/form';
import { table } from './components/table/table';
import { card  } from './components/card/card';     

export const routes: Routes = [

  {path:'', component:Form},
  {path:'productform', component:Form},
  {path:'producttable', component:table},
  {path:'productcard', component:card}

];
