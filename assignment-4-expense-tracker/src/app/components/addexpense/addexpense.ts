import { Component, inject } from '@angular/core';
import { ExpenseService } from '../../services/expense-service';
import { Expense, ExpenseCategory } from '../../models/expense';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-addexpense',
  imports: [FormsModule],
  templateUrl: './addexpense.html',
  styleUrl: './addexpense.css',
})
export class Addexpense {
  expenseService = inject(ExpenseService);
  router = inject(Router);

  newExpense: Partial<Expense> = {
    title: '',
    amount: 0,
    category: 'Other',
  };

  addExpense() {
    // Basic validation
    if (this.newExpense.title && this.newExpense.amount! > 0) {
      const expense: Expense = {
        id: crypto.randomUUID(), // Creates a unique ID
        title: this.newExpense.title,
        amount: this.newExpense.amount!,
        category: this.newExpense.category as ExpenseCategory,
      };

      // Add to our Signal-based service
      this.expenseService.addExpense(expense);

      // Redirect to the list view
      this.router.navigate(['/expenses']);
    }
  }
}
