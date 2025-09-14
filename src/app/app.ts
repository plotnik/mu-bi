import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MarkdownModule } from 'ngx-markdown';
import { StateService } from './services/state.service';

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
  private stateService = inject(StateService);
    
  // Properties for the two-way data binding with the textareas
  editableParagraph1: string = '';
  editableParagraph2: string = '';

  // Sample markdown text for the labels below
  markdownParagraph1: string = "This is the **first** source paragraph. It supports *Markdown*.";
  markdownParagraph2: string = "Here is the _second_ source paragraph. You can click the `plus` button to add it to an editor above.";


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
