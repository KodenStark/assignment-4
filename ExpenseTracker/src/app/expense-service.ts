import { computed, Injectable, signal } from '@angular/core';
import { Expense } from './Model/expense';

@Injectable({
  providedIn: 'root',
})
export class ExpenseService {
  expenses = signal<Expense[]>([]);
  categories = signal<string[]>([
    'Work',
    'Personal',
    'Grocery',
    'Utilities',
    'Shopping',
    'Travel',
    'Food',
    'Bills',
    'Other',
  ]);
  transactionCount = computed(() => this.expenses().length);
  totalExpense = computed(() => this.expenses().reduce((sum, expense) => sum + Number(expense.amount), 0));
  highestExpense = computed(() =>
    this.expenses().length > 0 ? Math.max(...this.expenses().map((e) => e.amount)) : 0,
  );
  averageExpense = computed(() => {
    const count = this.transactionCount();
    return count > 0 ? this.totalExpense() / count : 0;
  });

  // expense-service.ts
addExpense(expenseData: Omit<Expense, 'id'>) {
  const newExpense: Expense = {
    id: crypto.randomUUID(),
    ...expenseData
  };
  this.expenses.update(current => [...current, newExpense]);
}

  deleteExpense(id: string) {
    this.expenses.update((expenses) => expenses.filter((expense) => expense.id !== id));
  }
}
