import {ChangeDetectionStrategy, Component, signal, inject} from '@angular/core';
import {CommonModule} from '@angular/common';
import {MatIconModule} from '@angular/material/icon';
import {FormsModule} from '@angular/forms';
import {AiService} from './ai.service';

@Component({
  selector: 'app-visuals',
  imports: [CommonModule, MatIconModule, FormsModule],
  template: `
    <div class="max-w-7xl mx-auto px-4 py-12">
      <div class="mb-12">
        <h1 class="text-4xl font-black mb-2">VISUAL STUDIO</h1>
        <p class="text-zinc-500 uppercase tracking-widest text-xs">AI Image & Video Generation</p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <!-- Controls -->
        <div class="lg:col-span-1 space-y-8">
          <div class="bg-zinc-900/50 border border-white/10 rounded-2xl p-6 space-y-6">
            <div>
              <label for="gen-mode" class="block text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-2">Generation Type</label>
              <div id="gen-mode" class="grid grid-cols-2 gap-2">
                <button (click)="mode.set('image')" [class.bg-white]="mode() === 'image'" [class.text-black]="mode() === 'image'" class="py-2 rounded text-[10px] font-bold uppercase border border-white/10 transition-all">Image</button>
                <button (click)="mode.set('video')" [class.bg-white]="mode() === 'video'" [class.text-black]="mode() === 'video'" class="py-2 rounded text-[10px] font-bold uppercase border border-white/10 transition-all">Video</button>
              </div>
            </div>

            @if (mode() === 'image') {
              <div>
                <label for="img-model" class="block text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-2">Model</label>
                <select id="img-model" [(ngModel)]="imageModel" class="w-full bg-black border border-white/10 rounded p-3 text-xs uppercase font-bold focus:outline-none focus:border-primary">
                  <option value="gemini-3.1-flash-image-preview">Nano Banana 2 (Fast)</option>
                  <option value="gemini-3-pro-image-preview">Nano Banana Pro (High Quality)</option>
                </select>
              </div>

              @if (imageModel() === 'gemini-3-pro-image-preview') {
                <div>
                  <label for="img-size" class="block text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-2">Size</label>
                  <select id="img-size" [(ngModel)]="imageSize" class="w-full bg-black border border-white/10 rounded p-3 text-xs uppercase font-bold focus:outline-none focus:border-primary">
                    <option value="1K">1K</option>
                    <option value="2K">2K</option>
                    <option value="4K">4K</option>
                  </select>
                </div>
              }

              <div>
                <label for="img-aspect" class="block text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-2">Aspect Ratio</label>
                <select id="img-aspect" [(ngModel)]="aspectRatio" class="w-full bg-black border border-white/10 rounded p-3 text-xs uppercase font-bold focus:outline-none focus:border-primary">
                  <option value="1:1">1:1 Square</option>
                  <option value="16:9">16:9 Landscape</option>
                  <option value="9:16">9:16 Portrait</option>
                  <option value="4:3">4:3 Standard</option>
                  <option value="3:4">3:4 Vertical</option>
                  <option value="21:9">21:9 Ultrawide</option>
                </select>
              </div>
            } @else {
              <div>
                <label for="vid-model" class="block text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-2">Model</label>
                <select id="vid-model" [(ngModel)]="videoModel" class="w-full bg-black border border-white/10 rounded p-3 text-xs uppercase font-bold focus:outline-none focus:border-primary">
                  <option value="veo-3.1-generate-preview">Veo 3.1 (High Quality)</option>
                  <option value="veo-3.1-fast-generate-preview">Veo 3.1 Fast (Lower Latency)</option>
                </select>
              </div>

              <div>
                <label for="vid-aspect" class="block text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-2">Aspect Ratio</label>
                <select id="vid-aspect" [(ngModel)]="videoAspectRatio" class="w-full bg-black border border-white/10 rounded p-3 text-xs uppercase font-bold focus:outline-none focus:border-primary">
                  <option value="16:9">16:9 Landscape</option>
                  <option value="9:16">9:16 Portrait</option>
                </select>
              </div>
              <div class="space-y-2">
                <label for="vid-file" class="block text-[10px] font-bold uppercase tracking-widest text-zinc-500">Reference Image (Optional)</label>
                <input id="vid-file" type="file" (change)="onFileSelected($event)" class="text-[10px] text-zinc-500 file:bg-zinc-800 file:border-none file:text-white file:px-4 file:py-2 file:rounded file:mr-4 cursor-pointer">
              </div>
            }

            <div class="space-y-2">
              <label for="gen-prompt" class="block text-[10px] font-bold uppercase tracking-widest text-zinc-500">Prompt</label>
              <textarea id="gen-prompt" [(ngModel)]="prompt" placeholder="Describe what you want to see..." class="w-full bg-black border border-white/10 rounded p-4 text-sm focus:outline-none focus:border-primary h-32 resize-none"></textarea>
            </div>

            <button (click)="generate()" [disabled]="loading() || !prompt()" class="w-full bg-primary text-black py-4 rounded font-black uppercase tracking-widest hover:bg-yellow-400 transition-all disabled:opacity-50 flex items-center justify-center gap-2">
              @if (loading()) {
                <mat-icon class="animate-spin">sync</mat-icon> {{ status() }}
              } @else {
                <mat-icon>auto_awesome</mat-icon> Generate {{ mode() }}
              }
            </button>
          </div>
        </div>

        <!-- Preview -->
        <div class="lg:col-span-2">
          <div class="aspect-video bg-zinc-900 rounded-2xl border border-white/10 flex items-center justify-center overflow-hidden relative group">
            @if (resultUrl()) {
              @if (mode() === 'image') {
                <img [src]="resultUrl()" alt="Generated AI Visual" class="w-full h-full object-contain" referrerpolicy="no-referrer">
              } @else {
                <video [src]="resultUrl()" controls class="w-full h-full object-contain"></video>
              }
              <div class="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <button (click)="download()" class="bg-black/60 backdrop-blur p-3 rounded-full hover:bg-white hover:text-black transition-all">
                  <mat-icon>download</mat-icon>
                </button>
              </div>
            } @else {
              <div class="text-center text-zinc-700">
                <mat-icon class="text-6xl mb-4 opacity-20">
                  {{ mode() === 'image' ? 'image' : 'movie' }}
                </mat-icon>
                <p class="uppercase tracking-widest text-[10px] font-bold">Preview will appear here</p>
              </div>
            }

            @if (loading()) {
              <div class="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center text-center p-8">
                <div class="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-6"></div>
                <h3 class="text-xl font-black mb-2 uppercase tracking-tight">{{ status() }}</h3>
                <p class="text-zinc-400 text-xs uppercase tracking-widest max-w-xs">This may take a few moments depending on complexity.</p>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Visuals {
  private aiService = inject(AiService);

  mode = signal<'image' | 'video'>('image');
  imageModel = signal('gemini-3.1-flash-image-preview');
  videoModel = signal('veo-3.1-generate-preview');
  imageSize = signal('1K');
  aspectRatio = signal('1:1');
  videoAspectRatio = signal('16:9');
  prompt = signal('');
  loading = signal(false);
  status = signal('');
  resultUrl = signal('');
  selectedFile: File | null = null;

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  async generate() {
    this.loading.set(true);
    this.status.set('Initializing...');
    this.resultUrl.set('');

    try {
      const needsKey = this.imageModel().includes('image-preview') || this.mode() === 'video';
      if (needsKey) {
        const ok = await this.aiService.ensureApiKey();
        if (!ok) throw new Error('API Key required');
      }

      const ai = this.aiService.createClient();

      if (this.mode() === 'image') {
        this.status.set('Generating Image...');
        const response = await ai.models.generateContent({
          model: this.imageModel(),
          contents: { parts: [{ text: this.prompt() }] },
          config: {
            imageConfig: {
              aspectRatio: this.aspectRatio(),
              imageSize: this.imageModel() === 'gemini-3-pro-image-preview' ? this.imageSize() : undefined
            }
          }
        });

        const imagePart = response.candidates?.[0]?.content?.parts?.find(p => p.inlineData);
        if (imagePart?.inlineData) {
          this.resultUrl.set(`data:image/png;base64,${imagePart.inlineData.data}`);
        }
      } else {
        this.status.set('Starting Video Generation...');
        let imageBytes = '';
        if (this.selectedFile) {
          const reader = new FileReader();
          imageBytes = await new Promise((resolve) => {
            reader.onload = () => resolve((reader.result as string).split(',')[1]);
            reader.readAsDataURL(this.selectedFile!);
          });
        }

        let operation = await ai.models.generateVideos({
          model: this.videoModel(),
          prompt: this.prompt(),
          image: imageBytes ? { imageBytes, mimeType: this.selectedFile!.type } : undefined,
          config: {
            numberOfVideos: 1,
            resolution: '720p',
            aspectRatio: this.videoAspectRatio() as any
          }
        });

        while (!operation.done) {
          this.status.set('Rendering Video...');
          await new Promise(r => setTimeout(r, 5000));
          operation = await ai.operations.getVideosOperation({ operation });
        }

        const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
        if (downloadLink) {
          const res = await fetch(downloadLink, {
            headers: { 'x-goog-api-key': this.aiService.getApiKey() }
          });
          const blob = await res.blob();
          this.resultUrl.set(URL.createObjectURL(blob));
        }
      }
    } catch (e: any) {
      console.error(e);
      alert(e.message || 'Generation failed');
    } finally {
      this.loading.set(false);
    }
  }

  download() {
    const a = document.createElement('a');
    a.href = this.resultUrl();
    a.download = `aek-${this.mode()}-${Date.now()}`;
    a.click();
  }
}
