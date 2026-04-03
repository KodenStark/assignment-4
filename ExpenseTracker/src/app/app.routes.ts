import { Routes } from '@angular/router';
import { DashBoard } from './Components/dash-board/dash-board';
import { AddExpense } from './Components/add-expense/add-expense';
import { ExpenseList } from './Components/expense-list/expense-list';

export const routes: Routes = [

    {

        path: '',
        component: DashBoard,
        title: 'DashBoard'
    },
    {

        path: 'add',
        component: AddExpense,
        title: 'Add Expense'
    },
    {

        path: 'expenses',
        component: ExpenseList,
        title: 'Expense List'
    }
];
