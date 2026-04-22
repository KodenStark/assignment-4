import { Component, inject } from '@angular/core';
import { ExpenseService } from '../../services/expense-service';
import { Expenseitem } from '../expenseitem/expenseitem'; 
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-expenselist',
  imports: [Expenseitem, RouterLink],
  templateUrl: './expenselist.html',
  styleUrl: './expenselist.css',
})
export class Expenselist {
  expenseService = inject(ExpenseService);

  onDeleteExpense(id: string){
    this.expenseService.deleteExpense(id);
  }
}
