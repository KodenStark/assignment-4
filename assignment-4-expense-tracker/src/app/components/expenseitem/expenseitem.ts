import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Expense } from '../../models/expense';
import { CurrencyPipe, CommonModule } from '@angular/common';

@Component({
  selector: 'app-expenseitem',
  imports: [CurrencyPipe, CommonModule],
  templateUrl: './expenseitem.html',
  styleUrl: './expenseitem.css',
})
export class Expenseitem {
  @Input({ required: true }) expense!: Expense;

  @Output() delete = new EventEmitter<string>();

  onDelete() {
    this.delete.emit(this.expense.id);
  }
}
