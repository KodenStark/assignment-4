import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { Addexpense } from './components/addexpense/addexpense';
import { Expenselist } from './components/expenselist/expenselist';

export const routes: Routes = [
    {
        path: '',
        component: Dashboard,
        title: 'Dashboard',
    },
    {
        path: 'add',
        component: Addexpense,
        title: 'Add Expense',
    },
    {
        path: 'expenses',
        component: Expenselist,
        title: 'Expense List',
    }
];
