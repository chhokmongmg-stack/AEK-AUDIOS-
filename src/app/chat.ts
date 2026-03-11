import {ChangeDetectionStrategy, Component, signal, inject} from '@angular/core';
import {CommonModule} from '@angular/common';
import {MatIconModule} from '@angular/material/icon';
import {FormsModule} from '@angular/forms';
import {AiService} from './ai.service';
import {ThinkingLevel} from '@google/genai';

@Component({
  selector: 'app-chat',
  imports: [CommonModule, MatIconModule, FormsModule],
  template: `
    <div class="max-w-5xl mx-auto px-4 py-12 h-[calc(100vh-8rem)] flex flex-col">
      <div class="mb-8 flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-black mb-1">AI CHATBOT</h1>
          <p class="text-zinc-500 uppercase tracking-widest text-[10px] font-bold">Powered by Gemini 3.1 Pro</p>
        </div>
        <div class="flex gap-4">
          <button (click)="useFastMode.set(!useFastMode())" [class.bg-white]="useFastMode()" [class.text-black]="useFastMode()" class="px-4 py-2 rounded border border-white/10 text-[10px] font-bold uppercase flex items-center gap-2 transition-all">
            <mat-icon class="text-sm">bolt</mat-icon> Fast Mode
          </button>
          <button (click)="useSearch.set(!useSearch())" [class.bg-white]="useSearch()" [class.text-black]="useSearch()" class="px-4 py-2 rounded border border-white/10 text-[10px] font-bold uppercase flex items-center gap-2 transition-all">
            <mat-icon class="text-sm">search</mat-icon> Google Search
          </button>
          <button (click)="useThinking.set(!useThinking())" [class.bg-white]="useThinking()" [class.text-black]="useThinking()" class="px-4 py-2 rounded border border-white/10 text-[10px] font-bold uppercase flex items-center gap-2 transition-all">
            <mat-icon class="text-sm">psychology</mat-icon> Thinking Mode
          </button>
        </div>
      </div>

      <!-- Chat Area -->
      <div class="flex-grow bg-zinc-900/30 rounded-2xl border border-white/10 mb-6 overflow-hidden flex flex-col">
        <div class="flex-grow overflow-y-auto p-6 space-y-6">
          @for (msg of messages(); track msg.id) {
            <div class="flex gap-4" [class.flex-row-reverse]="msg.role === 'user'">
              <div class="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" [class.bg-primary]="msg.role === 'assistant'" [class.bg-zinc-700]="msg.role === 'user'">
                <mat-icon class="text-sm">{{ msg.role === 'assistant' ? 'smart_toy' : 'person' }}</mat-icon>
              </div>
              <div class="max-w-[80%] space-y-2">
                <div class="p-4 rounded-2xl text-sm leading-relaxed" [class.bg-zinc-800]="msg.role === 'assistant'" [class.bg-primary]="msg.role === 'user'" [class.text-black]="msg.role === 'user'">
                  {{ msg.text }}
                </div>
                @if (msg.sources) {
                  <div class="flex flex-wrap gap-2">
                    @for (source of msg.sources; track source.uri) {
                      <a [href]="source.uri" target="_blank" class="text-[10px] bg-white/5 px-2 py-1 rounded hover:bg-white/10 transition-colors flex items-center gap-1">
                        <mat-icon class="text-[12px]">link</mat-icon> {{ source.title || 'Source' }}
                      </a>
                    }
                  </div>
                }
              </div>
            </div>
          }
          @if (loading()) {
            <div class="flex gap-4">
              <div class="w-8 h-8 rounded-full bg-primary flex items-center justify-center animate-pulse">
                <mat-icon class="text-sm">smart_toy</mat-icon>
              </div>
              <div class="bg-zinc-800 p-4 rounded-2xl flex gap-1">
                <div class="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce"></div>
                <div class="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div class="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
              </div>
            </div>
          }
        </div>

        <!-- Input -->
        <div class="p-4 bg-zinc-900/50 border-t border-white/10">
          <div class="relative">
            <input
              [(ngModel)]="userInput"
              (keyup.enter)="sendMessage()"
              placeholder="Ask anything..."
              class="w-full bg-black border border-white/10 rounded-xl py-4 pl-6 pr-16 text-sm focus:outline-none focus:border-primary"
            />
            <button (click)="sendMessage()" [disabled]="!userInput() || loading()" class="absolute right-2 top-2 bottom-2 w-12 bg-primary text-black rounded-lg flex items-center justify-center hover:bg-yellow-400 transition-all disabled:opacity-50">
              <mat-icon>send</mat-icon>
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Chat {
  private aiService = inject(AiService);

  userInput = signal('');
  messages = signal<any[]>([]);
  loading = signal(false);
  useSearch = signal(false);
  useThinking = signal(false);
  useFastMode = signal(false);

  async sendMessage() {
    const text = this.userInput();
    if (!text || this.loading()) return;

    const userMsg = { id: Date.now(), role: 'user', text };
    this.messages.update(m => [...m, userMsg]);
    this.userInput.set('');
    this.loading.set(true);

    try {
      const ai = this.aiService.createClient();
      
      let model = 'gemini-3.1-pro-preview';
      if (this.useSearch()) {
        model = 'gemini-3-flash-preview';
      } else if (this.useFastMode()) {
        model = 'gemini-3.1-flash-lite-preview';
      }

      const config: any = {};
      if (this.useSearch()) {
        config.tools = [{ googleSearch: {} }];
      }
      // Thinking mode is only supported on Pro models
      if (this.useThinking() && !this.useSearch() && !this.useFastMode()) {
        config.thinkingConfig = { thinkingLevel: ThinkingLevel.HIGH };
      }

      const response = await ai.models.generateContent({
        model,
        contents: text,
        config
      });

      const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks
        ?.filter(c => c.web)
        ?.map(c => ({ uri: c.web?.uri, title: c.web?.title }));

      const assistantMsg = {
        id: Date.now() + 1,
        role: 'assistant',
        text: response.text,
        sources
      };
      this.messages.update(m => [...m, assistantMsg]);
    } catch (e: any) {
      console.error(e);
      alert('Chat error: ' + (e.message || 'Unknown error'));
      this.messages.update(m => [...m, { id: Date.now(), role: 'assistant', text: 'Sorry, I encountered an error: ' + e.message }]);
    } finally {
      this.loading.set(false);
    }
  }
}
