import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MarkdownModule } from 'ngx-markdown';
import { BilinguaService } from './services/bilingua.service';
import { switchMap } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-root',
  imports: [
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSnackBarModule,
    FormsModule,
    MarkdownModule,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  bilinguaService = inject(BilinguaService);  
  private snackBar = inject(MatSnackBar);  

  // Properties for the two-way data binding with the textareas
  editableParagraph1: string = '';
  editableParagraph2: string = '';

  // Sample markdown text for the labels below
  markdownParagraph1: string = '';
  markdownParagraph2: string = '';

  ptr: number = 0;
  
  constructor() {
    this.bilinguaService.getPtr().subscribe({
      next: (ptr) => {
        this.ptr = ptr;
        console.log('Current pointer:', ptr);
      },
      error: (error) => {
        console.error('Error getting pointer:', error);
      }
    });

    this.readPars();
  }

  readPars(): void {
    this.bilinguaService.getPars(0).pipe(
      switchMap(pair0 => {
        // console.log('getPair(0) result:', pair0);
        this.editableParagraph1 = pair0.left;
        this.editableParagraph2 = pair0.right;
        return this.bilinguaService.getPars(1);
      })
    ).subscribe({
      next: (pair1) => {
        // console.log('getPair(1) result:', pair1);
        this.markdownParagraph1 = pair1.left;
        this.markdownParagraph2 = pair1.right;
      },
      error: (error) => {
        console.error(`Error in observable chain:`, error);
      }
    });
  }

  onNext(): void {
    // Increment the pointer and save it using the service, then read the new paragraphs
    this.ptr += 1;
    this.bilinguaService.setPtr(this.ptr).subscribe({
      next: () => {
        console.log('Pointer updated to:', this.ptr);
        this.readPars();
      },
      error: (error) => {
        console.error('Error setting pointer:', error);
      }
    });
  }
  
  onPrev(): void {
    // Decrement the pointer and save it using the service, then read the new paragraphs
    if (this.ptr > 0) {
      this.ptr -= 1;
      this.bilinguaService.setPtr(this.ptr).subscribe({
        next: () => {
          console.log('Pointer updated to:', this.ptr);
          this.readPars();
        },
        error: (error) => {
          console.error('Error setting pointer:', error);
        }
      });
    } else {
      console.log('Already at the beginning, cannot decrement pointer.');
    }
  }

  /**
   * Placeholder function for the 'Save' button click.
   */
  onSave(): void {
    this.bilinguaService.save({ left: this.editableParagraph1, right: this.editableParagraph2 }).subscribe({
      next: () => {
        this.readPars();
        // Show material toast
        this.snackBar.open('Saved', 'Close', {
          duration: 1000,
          horizontalPosition: 'center',
          verticalPosition: 'top'
        });
      },
      error: (error) => {
        console.error('Error saving paragraphs:', error);
        // Show error toast
        this.snackBar.open('Error saving paragraphs', 'Close', {
          duration: 5000,
          horizontalPosition: 'center',
          verticalPosition: 'bottom'
        });
      }
    });
  }

  /**
   * Handles the 'Add' button click.
   * @param text The markdown text to add to an editor.
   * @param targetEditor A number (1 or 2) indicating which editor to populate.
   */
  onAdd(text: string, targetEditor: 1 | 2): void {
    if (targetEditor === 1) {
      this.editableParagraph1 += '\n' + text;
      this.markdownParagraph1 = '';
      console.log(`Added text to editor 1.`);
    } else {
      this.editableParagraph2 += '\n' + text;
      this.markdownParagraph2 = '';
      console.log(`Added text to editor 2.`);
    }
    // Save current paragraph from editableParagraph1 and editableParagraph2
    // and next paragraph from markdownParagraph1 and markdownParagraph2
    this.bilinguaService.save({ left: this.editableParagraph1, right: this.editableParagraph2 }).pipe(
      switchMap(() => {
        return this.bilinguaService.setPtr(this.ptr + 1);
      }),
      switchMap(() => {
        // After saving current paragraph, save the next paragraph from markdown fields
        return this.bilinguaService.save({ left: this.markdownParagraph1, right: this.markdownParagraph2 });
      }),
      switchMap(() => {
        return this.bilinguaService.setPtr(this.ptr - 1);
      }),
    ).subscribe({
      next: () => {
        this.readPars();
        console.log('Both current and next paragraphs saved successfully.');
        this.snackBar.open('Added', 'Close', {
          duration: 1000,
          horizontalPosition: 'center',
          verticalPosition: 'bottom'
        });
      },
      error: (error) => {
        console.error('Error saving paragraphs:', error);
        this.snackBar.open('Error saving paragraphs', 'Close', {
          duration: 5000,
          horizontalPosition: 'center',
          verticalPosition: 'bottom'
        });
      }
    });
  }
}
