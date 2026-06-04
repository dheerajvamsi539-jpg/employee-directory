import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-employee-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './employee-profile.component.html',
  styleUrl: './employee-profile.component.css'
})
export class EmployeeProfileComponent implements OnInit {
  employee: any;
  employeeId: number | null = null;
  isAdmin: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private employeeService: EmployeeService,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    this.isAdmin = this.authService.hasRole('ADMIN');
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.employeeId = +id;
        this.employeeService.getEmployeeById(this.employeeId).subscribe(
          data => this.employee = data,
          error => {
            console.error('Error fetching employee profile', error);
            // Handle unauthorized access or not found
            if (error.status === 403) {
              alert('You are not authorized to view this profile.');
              this.router.navigate(['/employees']);
            } else if (error.status === 404) {
              alert('Employee not found.');
              this.router.navigate(['/employees']);
            }
          }
        );
      }
    });
  }

  // Optional: Add update functionality for admin
  updateEmployee(): void {
    if (this.employeeId && this.isAdmin) {
      this.employeeService.updateEmployee(this.employeeId, this.employee).subscribe(
        () => alert('Employee updated successfully!'),
        error => console.error('Error updating employee', error)
      );
    }
  }

  goBack(): void {
    this.router.navigate(['/employees']);
  }
}