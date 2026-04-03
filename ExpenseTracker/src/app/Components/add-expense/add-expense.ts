import { Component, signal, inject } from '@angular/core';
import { ExpenseCategory, Expense } from '../../Model/expense';
import { ExpenseService } from '../../expense-service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-expense',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-expense.html',
  styleUrl: './add-expense.css',
})
export class AddExpense {
  expenseService = inject(ExpenseService);
  router = inject(Router);

  title = signal('');
  amount = signal(0);
  category = signal<ExpenseCategory>('Other');
  

  addNewExpense() {
    const newExpense: Expense = {
      id: crypto.randomUUID(),
      title: this.title(),
      amount: this.amount(),
      category: this.category(),
    };
    this.expenseService.addExpense(newExpense);
    this.router.navigate(['/expenses']);
  }

}
