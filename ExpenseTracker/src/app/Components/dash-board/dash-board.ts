import { Component, computed, inject } from '@angular/core';
import { ExpenseService } from '../../expense-service';

@Component({
  selector: 'app-dash-board',
  imports: [],
  templateUrl: './dash-board.html',
  styleUrl: './dash-board.css',
})
export class DashBoard {
 
  expenseService = inject(ExpenseService);

  totalExpense = this.expenseService.totalExpense;
  numberOfExpenses = this.expenseService.transactionCount;
  averageExpense = computed(() => this.expenseService.averageExpense());
  highestExpense = computed(() => this.expenseService.highestExpense());

  
}
