import { Component, inject, input } from '@angular/core';
import { ExpenseService } from '../../expense-service';
import { ExpenseCategory } from '../../Model/expense';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-expense-item',
  imports: [CommonModule],
  templateUrl: './expense-item.html',
  styleUrl: './expense-item.css',
})
export class ExpenseItem {
  expenseService = inject(ExpenseService);
  expense = input.required<{
    id: string;
    title: string;
    amount: number;
    category: ExpenseCategory;
  }>();

  onDeleteExpense() {
    this.expenseService.deleteExpense(this.expense().id);
  }

  getCategoryColor(category: string): string {
    const colors: Record<string, string> = {
      Work: '#007bff',
      Personal: '#6c757d',
      Grocery: '#28a745',
      Utilities: '#ffc107',
      Shopping: '#17a2b8',
      Travel: '#6f42c1',
      Food: '#fd7e14',
      Bills: '#dc3545',
      Other: '#495057', // A dark grey for 'Other'
    };
    return colors[category] || '#adb5bd'; // Fallback color
  }
}
