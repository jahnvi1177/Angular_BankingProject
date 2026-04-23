import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { txns } from '../bank';

@Component({
  selector: 'app-record-table',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './record-table.component.html',
  styleUrls: ['./record-table.component.css']
})
export class RecordTableComponent {

  transactions: any[] = [];
  filteredTransactions: any[] = [];
  selectedDate: string = '';
  errorMessage: string = '';

  constructor() {
    this.getTransactions();
  }

  getTransactions() {
    this.transactions = txns;
    this.filteredTransactions = [...this.transactions];
    this.errorMessage = ''; 
  }

  filterByDate() {

  if (!this.selectedDate) {
    this.errorMessage = 'Please select a valid date';
    this.filteredTransactions = [];
    return;
  }

  const result = this.transactions.filter(txn =>
    txn.date === this.selectedDate
  );

  if (result.length === 0) {
    this.errorMessage = 'No transactions found for selected date';
    this.filteredTransactions = [];
  } else {
    this.errorMessage = '';
    this.filteredTransactions = [...result];
  }
}

  sortByAmount() {
    this.filteredTransactions.sort((a, b) => a.amount - b.amount);
  }
}