import {ChangeDetectionStrategy, Component, signal, inject} from '@angular/core';
import {CommonModule} from '@angular/common';
import {MatIconModule} from '@angular/material/icon';
import {FormsModule} from '@angular/forms';
import {AiService} from './ai.service';

@Component({
  selector: 'app-script-generator',
  imports: [CommonModule, MatIconModule, FormsModule],
  template: `
    <div class="max-w-7xl mx-auto px-4 py-12">
      <div class="flex flex-col lg:flex-row gap-12">
        <!-- Input Panel -->
        <div class="flex-1 space-y-8">
          <div>
            <h2 class="text-3xl font-black mb-2">SCRIPT MASTER</h2>
            <p class="text-zinc-500">Transform your story into a professional film script.</p>
          </div>

          <div class="space-y-4">
            <label for="story-input" class="block text-xs font-bold uppercase tracking-widest text-zinc-400">Story Text / Concept</label>
            <textarea
              id="story-input"
              [(ngModel)]="storyInput"
              placeholder="Enter your story text here..."
              class="w-full h-64 bg-zinc-900 border border-white/10 rounded-xl p-6 text-white focus:outline-none focus:border-primary transition-colors resize-none"
            ></textarea>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="space-y-4">
              <label for="genre-select" class="block text-xs font-bold uppercase tracking-widest text-zinc-400">Genre</label>
              <select id="genre-select" [(ngModel)]="selectedGenre" class="w-full bg-zinc-900 border border-white/10 rounded-lg p-4 text-white focus:outline-none focus:border-primary">
                @for (genre of genres; track genre) {
                  <option [value]="genre">{{ genre }}</option>
                }
              </select>
            </div>
            <div class="space-y-4">
              <label for="style-select" class="block text-xs font-bold uppercase tracking-widest text-zinc-400">Visual Style</label>
              <select id="style-select" [(ngModel)]="selectedStyle" class="w-full bg-zinc-900 border border-white/10 rounded-lg p-4 text-white focus:outline-none focus:border-primary">
                <option value="cinematic">Cinematic 8K</option>
                <option value="noir">Film Noir</option>
                <option value="vibrant">Vibrant / Modern</option>
                <option value="historical">Historical / Ancient</option>
              </select>
            </div>
          </div>

          <button
            (click)="generateScript()"
            [disabled]="isLoading() || !storyInput()"
            class="w-full bg-primary text-black py-5 rounded-xl font-black uppercase tracking-[0.2em] hover:bg-yellow-400 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            @if (isLoading()) {
              <mat-icon class="animate-spin">sync</mat-icon> Processing...
            } @else {
              <mat-icon>auto_awesome</mat-icon> Generate Professional Script
            }
          </button>
        </div>

        <!-- Output Panel -->
        <div class="flex-1 bg-zinc-900/50 rounded-2xl border border-white/10 overflow-hidden flex flex-col min-h-[600px]">
          <div class="bg-zinc-900 p-4 border-b border-white/10 flex items-center justify-between">
            <div class="flex items-center gap-2">
              <div class="w-3 h-3 rounded-full bg-red-500"></div>
              <div class="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div class="w-3 h-3 rounded-full bg-green-500"></div>
              <span class="ml-4 text-[10px] font-bold uppercase tracking-widest text-zinc-500">Output Preview</span>
            </div>
            <div class="flex gap-2">
              <button class="p-2 hover:bg-white/10 rounded transition-colors text-zinc-400">
                <mat-icon class="text-sm">content_copy</mat-icon>
              </button>
              <button class="p-2 hover:bg-white/10 rounded transition-colors text-zinc-400">
                <mat-icon class="text-sm">download</mat-icon>
              </button>
            </div>
          </div>

          <div class="flex-grow p-8 font-mono text-sm overflow-y-auto leading-relaxed whitespace-pre-wrap">
            @if (generatedScript()) {
              {{ generatedScript() }}
            } @else {
              <div class="h-full flex flex-col items-center justify-center text-zinc-600 text-center">
                <mat-icon class="text-6xl mb-4 opacity-20">movie_filter</mat-icon>
                <p>Your generated script will appear here.</p>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ScriptGenerator {
  private aiService = inject(AiService);

  storyInput = signal('');
  selectedGenre = signal('Cinema');
  selectedStyle = signal('cinematic');
  generatedScript = signal('');
  isLoading = signal(false);

  genres = [
    'Cinema (Sad)', 'Romance (Jealousy)', 'Educational (Morality)', 'Horror', 'Ancient War', 'Historical War', 'Investigation', 'Comedy', 'Action', 'Magic', 'Sci-Fi', 'Documentary'
  ];

  async generateScript() {
    this.isLoading.set(true);
    try {
      const ai = this.aiService.createClient();
      const model = 'gemini-3.1-pro-preview';

      const prompt = `
        You are a professional film scriptwriter. Convert the following story text into a professional film script.
        Include:
        1. Scene headings (EXT. / INT.)
        2. Character names and dialogue
        3. Action descriptions
        4. Camera directions (including drone shots: front, back, left, right)
        5. Lighting and mood suggestions

        Story Text: ${this.storyInput()}
        Genre: ${this.selectedGenre()}
        Style: ${this.selectedStyle()}

        Format the output as a professional script.
      `;

      const response = await ai.models.generateContent({
        model,
        contents: prompt,
      });

      this.generatedScript.set(response.text || 'Failed to generate script.');
    } catch (error: any) {
      console.error('Error generating script:', error);
      alert('Script generation failed: ' + (error.message || 'Unknown error'));
      this.generatedScript.set('An error occurred while generating the script: ' + error.message);
    } finally {
      this.isLoading.set(false);
    }
  }
}
