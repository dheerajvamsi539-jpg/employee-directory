import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './employee-list.component.html',
  styleUrl: './employee-list.component.css'
})
export class EmployeeListComponent implements OnInit {
  employees: any[] = [];
  filterDepartment: string = '';

  constructor(private employeeService: EmployeeService) { }

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    if (this.filterDepartment) {
      this.employeeService.getEmployeesByDepartment(this.filterDepartment).subscribe(
        data => this.employees = data,
        error => console.error('Error fetching employees by department', error)
      );
    } else {
      this.employeeService.getAllEmployees().subscribe(
        data => this.employees = data,
        error => console.error('Error fetching all employees', error)
      );
    }
  }

  deleteEmployee(id: number): void {
    this.employeeService.deleteEmployee(id).subscribe(
      () => this.loadEmployees(),
      error => console.error('Error deleting employee', error)
    );
  }
}