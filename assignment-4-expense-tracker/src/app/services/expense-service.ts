import { Injectable, signal, computed } from '@angular/core';
import { Expense, ExpenseCategory } from '../models/expense';

@Injectable({
  providedIn: 'root',
})
export class ExpenseService {
  private expenseSignal = signal<Expense[]>([]);

  categories = signal<ExpenseCategory[]>([
    'Work',
    'Personal',
    'Grocery',
    'Utilities',
    'Shopping',
    'Travel',
    'Food',
    'Bills',
    'Other'
  ]);

  expenses = this.expenseSignal.asReadonly();

  transactionCount = computed(() => this.expenseSignal().length);
  totalExpense = computed(() => this.expenseSignal().reduce((sum, exp) => sum + exp.amount, 0));

  highestExpense = computed(() => {
    const list = this.expenseSignal();
    return list.length > 0 ? Math.max(...list.map(e => e.amount)) : 0;
  });

  averageExpense = computed(() => {
    const count = this.transactionCount();
    return count > 0 ? this.totalExpense() / count : 0;
  });

  addExpense(expense: Expense){
    this.expenseSignal.update(current => [...current, expense]);
  }

  deleteExpense(id: string){
    this.expenseSignal.update(current => current.filter(exp => exp.id !== id));
  }
}
