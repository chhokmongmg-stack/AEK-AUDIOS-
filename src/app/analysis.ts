import {ChangeDetectionStrategy, Component, signal, inject} from '@angular/core';
import {CommonModule} from '@angular/common';
import {MatIconModule} from '@angular/material/icon';
import {FormsModule} from '@angular/forms';
import {AiService} from './ai.service';

@Component({
  selector: 'app-analysis',
  imports: [CommonModule, MatIconModule, FormsModule],
  template: `
    <div class="max-w-7xl mx-auto px-4 py-12">
      <div class="mb-12">
        <h1 class="text-4xl font-black mb-2">ANALYSIS STUDIO</h1>
        <p class="text-zinc-500 uppercase tracking-widest text-xs">Image & Video Understanding</p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <!-- Upload & Controls -->
        <div class="space-y-8">
          <div class="bg-zinc-900/50 border border-white/10 rounded-2xl p-6 space-y-6">
            <div class="grid grid-cols-2 gap-2">
              <button (click)="type.set('image')" [class.bg-white]="type() === 'image'" [class.text-black]="type() === 'image'" class="py-2 rounded text-[10px] font-bold uppercase border border-white/10 transition-all">Image</button>
              <button (click)="type.set('video')" [class.bg-white]="type() === 'video'" [class.text-black]="type() === 'video'" class="py-2 rounded text-[10px] font-bold uppercase border border-white/10 transition-all">Video</button>
            </div>

            <div class="flex flex-col items-center justify-center p-12 border-2 border-dashed border-white/10 rounded-xl bg-black/40 relative">
              <input type="file" (change)="onFileSelected($event)" class="absolute inset-0 opacity-0 cursor-pointer">
              <mat-icon class="text-4xl mb-4 text-zinc-600">cloud_upload</mat-icon>
              <p class="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                {{ selectedFile ? selectedFile.name : 'Click to upload ' + type() }}
              </p>
            </div>

            <div class="space-y-2">
              <label class="block text-[10px] font-bold uppercase tracking-widest text-zinc-500">Analysis Prompt</label>
              <textarea [(ngModel)]="prompt" placeholder="What should I look for?" class="w-full bg-black border border-white/10 rounded p-4 text-sm focus:outline-none focus:border-primary h-32 resize-none"></textarea>
            </div>

            <div class="flex items-center gap-4">
              <button (click)="useMaps.set(!useMaps())" [class.bg-white]="useMaps()" [class.text-black]="useMaps()" class="flex-grow py-3 rounded border border-white/10 text-[10px] font-bold uppercase flex items-center justify-center gap-2 transition-all">
                <mat-icon class="text-sm">place</mat-icon> Maps Grounding
              </button>
            </div>

            <button (click)="analyze()" [disabled]="loading() || !selectedFile" class="w-full bg-primary text-black py-4 rounded font-black uppercase tracking-widest hover:bg-yellow-400 transition-all disabled:opacity-50 flex items-center justify-center gap-2">
              @if (loading()) {
                <mat-icon class="animate-spin">sync</mat-icon> Analyzing...
              } @else {
                <mat-icon>search_insights</mat-icon> Start Analysis
              }
            </button>
          </div>
        </div>

        <!-- Results -->
        <div class="space-y-8">
          <div class="bg-zinc-900/50 border border-white/10 rounded-2xl p-6 min-h-[400px] flex flex-col">
            <h2 class="text-xl font-black uppercase tracking-tight mb-6 flex items-center gap-2">
              <mat-icon class="text-primary">analytics</mat-icon> Results
            </h2>
            <div class="flex-grow font-mono text-sm leading-relaxed whitespace-pre-wrap text-zinc-300">
              @if (results()) {
                {{ results() }}
              } @else {
                <div class="h-full flex flex-col items-center justify-center text-zinc-700 text-center">
                  <mat-icon class="text-6xl mb-4 opacity-20">biotech</mat-icon>
                  <p class="uppercase tracking-widest text-[10px] font-bold">Analysis results will appear here</p>
                </div>
              }
            </div>
            @if (mapsSources().length > 0) {
              <div class="mt-6 pt-6 border-t border-white/10 space-y-2">
                <h3 class="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Maps Sources</h3>
                <div class="flex flex-wrap gap-2">
                  @for (source of mapsSources(); track source.uri) {
                    <a [href]="source.uri" target="_blank" class="text-[10px] bg-primary/10 text-primary px-3 py-1 rounded-full hover:bg-primary/20 transition-colors flex items-center gap-1">
                      <mat-icon class="text-[12px]">place</mat-icon> {{ source.title || 'View on Maps' }}
                    </a>
                  }
                </div>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Analysis {
  private aiService = inject(AiService);

  type = signal<'image' | 'video'>('image');
  selectedFile: File | null = null;
  prompt = signal('Analyze this content in detail.');
  loading = signal(false);
  results = signal('');
  useMaps = signal(false);
  mapsSources = signal<any[]>([]);

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  async analyze() {
    if (!this.selectedFile) return;
    this.loading.set(true);
    this.results.set('');
    this.mapsSources.set([]);

    try {
      const reader = new FileReader();
      const base64 = await new Promise<string>((resolve) => {
        reader.onload = () => resolve((reader.result as string).split(',')[1]);
        reader.readAsDataURL(this.selectedFile!);
      });

      const ai = this.aiService.createClient();
      
      // Maps grounding is only supported in Gemini 2.5 series models
      const model = this.useMaps() ? 'gemini-2.5-flash' : 'gemini-3.1-pro-preview';

      const config: any = {};
      if (this.useMaps()) {
        config.tools = [{ googleMaps: {} }];
      }

      const response = await ai.models.generateContent({
        model,
        contents: {
          parts: [
            { inlineData: { data: base64, mimeType: this.selectedFile.type } },
            { text: this.prompt() }
          ]
        },
        config
      });

      this.results.set(response.text || '');

      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
      if (chunks) {
        const sources = chunks
          .filter(c => c.maps)
          .map(c => ({ uri: c.maps?.uri, title: c.maps?.title }));
        this.mapsSources.set(sources);
      }
    } catch (e: any) {
      console.error(e);
      alert('Analysis failed: ' + (e.message || 'Unknown error'));
      this.results.set('Analysis failed: ' + e.message);
    } finally {
      this.loading.set(false);
    }
  }
}
