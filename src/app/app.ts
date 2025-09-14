import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MarkdownModule } from 'ngx-markdown';
import { BilinguaService } from './services/bilingua.service';
import { switchMap } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    MarkdownModule,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected title = 'mu-bi';
  private bilinguaService = inject(BilinguaService);  

  // Properties for the two-way data binding with the textareas
  editableParagraph1: string = '';
  editableParagraph2: string = '';

  // Sample markdown text for the labels below
  markdownParagraph1: string = '';
  markdownParagraph2: string = '';

  constructor() {
    // Call getPtr value from bilinguaService and print result, 
    // then call getPair(0) and print result,
    // then call getPair(1) and print result.

    const handleError = (error: any, operation: string) => {
      console.error(`Error ${operation}:`, error);
    };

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
      error: (error) => handleError(error, 'in observable chain')
    });
  }

  /**
   * Placeholder function for the 'Save' button click.
   */
  onSave(): void {
    console.log("Save clicked!");
    console.log("Paragraph 1:", this.editableParagraph1);
    console.log("Paragraph 2:", this.editableParagraph2);
    // In a real app, you would save this data to a service or backend.
  }

  /**
   * Handles the 'Add' button click.
   * @param text The markdown text to add to an editor.
   * @param targetEditor A number (1 or 2) indicating which editor to populate.
   */
  onAdd(text: string, targetEditor: 1 | 2): void {
     // A simple way to strip markdown for the textarea: replace bold/italic markers.
     const plainText = text.replace(/[*_`]/g, '');

    if (targetEditor === 1) {
      this.editableParagraph1 = plainText;
      console.log(`Added text to editor 1.`);
    } else {
      this.editableParagraph2 = plainText;
      console.log(`Added text to editor 2.`);
    }
  }
}
