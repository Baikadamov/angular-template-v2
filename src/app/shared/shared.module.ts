import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * SharedModule
 * 
 * This module contains shared components, directives, and pipes
 * that are used across multiple feature modules.
 * 
 * Import this module in feature modules that need access to shared functionality.
 */
@NgModule({
  declarations: [
    // Add shared components, directives, and pipes here
  ],
  imports: [
    CommonModule
  ],
  exports: [
    // Export components, directives, and pipes that should be available to other modules
    CommonModule
  ]
})
export class SharedModule { }
