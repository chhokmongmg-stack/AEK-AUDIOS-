import {ChangeDetectionStrategy, Component, signal, inject} from '@angular/core';
import {CommonModule} from '@angular/common';
import {MatIconModule} from '@angular/material/icon';
import {FormsModule} from '@angular/forms';
import {AiService} from './ai.service';
import {Modality} from '@google/genai';

@Component({
  selector: 'app-audio',
  imports: [CommonModule, MatIconModule, FormsModule],
  template: `
    <div class="max-w-7xl mx-auto px-4 py-12">
      <div class="mb-12">
        <h1 class="text-4xl font-black mb-2">AUDIO LAB</h1>
        <p class="text-zinc-500 uppercase tracking-widest text-xs">TTS, Transcription & Live Conversation</p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <!-- TTS & Transcription -->
        <div class="space-y-8">
          <!-- TTS -->
          <div class="bg-zinc-900/50 border border-white/10 rounded-2xl p-6 space-y-6">
            <h2 class="text-xl font-black uppercase tracking-tight flex items-center gap-2">
              <mat-icon class="text-primary">audio_spark</mat-icon> Speech Generation
            </h2>
            <div class="space-y-2">
              <label for="tts-input" class="block text-[10px] font-bold uppercase tracking-widest text-zinc-500">Text to Speak</label>
              <textarea id="tts-input" [(ngModel)]="ttsText" placeholder="Enter text to convert to speech..." class="w-full bg-black border border-white/10 rounded p-4 text-sm focus:outline-none focus:border-primary h-32 resize-none"></textarea>
            </div>
            
            <div class="space-y-4">
              <div class="flex items-center justify-between">
                <label for="tts-mode" class="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Mode</label>
                <div id="tts-mode" class="flex gap-2">
                  <button (click)="ttsMode.set('single')" [class.bg-white]="ttsMode() === 'single'" [class.text-black]="ttsMode() === 'single'" class="px-3 py-1 rounded text-[10px] font-bold uppercase border border-white/10 transition-all">Single</button>
                  <button (click)="ttsMode.set('multi')" [class.bg-white]="ttsMode() === 'multi'" [class.text-black]="ttsMode() === 'multi'" class="px-3 py-1 rounded text-[10px] font-bold uppercase border border-white/10 transition-all">Multi</button>
                </div>
              </div>

              @if (ttsMode() === 'single') {
                <div class="space-y-2">
                  <label for="voice-select" class="block text-[10px] font-bold uppercase tracking-widest text-zinc-500">Voice Selection</label>
                  <div class="flex gap-4">
                    <select id="voice-select" [(ngModel)]="selectedVoice" class="flex-grow bg-black border border-white/10 rounded p-3 text-xs uppercase font-bold focus:outline-none focus:border-primary">
                      <option value="Puck">Puck (Female)</option>
                      <option value="Charon">Charon (Male)</option>
                      <option value="Kore">Kore (Female)</option>
                      <option value="Fenrir">Fenrir (Male)</option>
                      <option value="Zephyr">Zephyr (Female)</option>
                      <option value="Makara">Makara</option>
                      <option value="Neak Ta">Neak Ta</option>
                      <option value="Srey Pich">Srey Pich</option>
                    </select>
                    <button (click)="generateSpeech()" [disabled]="loadingTts() || !ttsText()" class="bg-white text-black px-6 py-3 rounded font-bold uppercase tracking-widest text-xs hover:bg-primary transition-all disabled:opacity-50 flex items-center gap-2">
                      @if (loadingTts()) {
                        <mat-icon class="animate-spin text-sm">sync</mat-icon> Generating...
                      } @else {
                        <mat-icon class="text-sm">play_arrow</mat-icon> Generate
                      }
                    </button>
                  </div>
                </div>
              } @else {
                <div class="grid grid-cols-2 gap-4">
                  <div class="space-y-2">
                    <label for="voice-1" class="block text-[10px] font-bold uppercase tracking-widest text-zinc-500">Speaker 1 (Joe)</label>
                    <select id="voice-1" [(ngModel)]="voice1" class="w-full bg-black border border-white/10 rounded p-3 text-xs uppercase font-bold focus:outline-none focus:border-primary">
                      <option value="Charon">Charon</option>
                      <option value="Fenrir">Fenrir</option>
                      <option value="Makara">Makara</option>
                      <option value="Neak Ta">Neak Ta</option>
                      <option value="Srey Pich">Srey Pich</option>
                    </select>
                  </div>
                  <div class="space-y-2">
                    <label for="voice-2" class="block text-[10px] font-bold uppercase tracking-widest text-zinc-500">Speaker 2 (Jane)</label>
                    <select id="voice-2" [(ngModel)]="voice2" class="w-full bg-black border border-white/10 rounded p-3 text-xs uppercase font-bold focus:outline-none focus:border-primary">
                      <option value="Puck">Puck</option>
                      <option value="Kore">Kore</option>
                      <option value="Zephyr">Zephyr</option>
                      <option value="Makara">Makara</option>
                      <option value="Neak Ta">Neak Ta</option>
                      <option value="Srey Pich">Srey Pich</option>
                    </select>
                  </div>
                </div>
                <div class="flex items-center justify-between">
                  <p class="text-[10px] text-zinc-500 italic">Format: Joe: Hello\nJane: Hi</p>
                  <button (click)="generateSpeech()" [disabled]="loadingTts() || !ttsText()" class="bg-white text-black px-6 py-3 rounded font-bold uppercase tracking-widest text-xs hover:bg-primary transition-all disabled:opacity-50 flex items-center gap-2">
                    @if (loadingTts()) {
                      <mat-icon class="animate-spin text-sm">sync</mat-icon> Generating...
                    } @else {
                      <mat-icon class="text-sm">play_arrow</mat-icon> Generate
                    }
                  </button>
                </div>
              }
            </div>
            @if (audioUrl()) {
              <div class="space-y-4">
                <audio [src]="audioUrl()" controls class="w-full"></audio>
                <button (click)="generateVideo(ttsText())" [disabled]="loadingVideo()" class="w-full bg-zinc-800 text-white py-3 rounded font-bold uppercase tracking-widest text-[10px] hover:bg-zinc-700 transition-all flex items-center justify-center gap-2 border border-white/10">
                  <mat-icon class="text-sm">movie</mat-icon> Visualize with Veo 3.1
                </button>
              </div>
            }
          </div>

          <!-- Transcription -->
          <div class="bg-zinc-900/50 border border-white/10 rounded-2xl p-6 space-y-6">
            <h2 class="text-xl font-black uppercase tracking-tight flex items-center gap-2">
              <mat-icon class="text-primary">speech_to_text</mat-icon> Transcription
            </h2>
            <div class="flex flex-col items-center justify-center p-8 border-2 border-dashed border-white/10 rounded-xl bg-black/40">
              <button (click)="toggleRecording()" [class.bg-red-500]="isRecording()" class="w-20 h-20 rounded-full border-4 border-white/20 flex items-center justify-center transition-all hover:scale-110">
                <mat-icon class="text-4xl">{{ isRecording() ? 'stop' : 'mic' }}</mat-icon>
              </button>
              <p class="mt-4 text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                {{ isRecording() ? 'Recording...' : 'Click to start recording' }}
              </p>
            </div>
            @if (transcription()) {
              <div class="space-y-4">
                <div class="p-4 bg-black rounded border border-white/10 text-sm italic text-zinc-300">
                  "{{ transcription() }}"
                </div>
                <button (click)="generateVideo(transcription())" [disabled]="loadingVideo()" class="w-full bg-zinc-800 text-white py-3 rounded font-bold uppercase tracking-widest text-[10px] hover:bg-zinc-700 transition-all flex items-center justify-center gap-2 border border-white/10">
                  <mat-icon class="text-sm">movie</mat-icon> Visualize Transcription
                </button>
              </div>
            }
          </div>

          <!-- Video Preview -->
          @if (videoUrl() || loadingVideo()) {
            <div class="bg-zinc-900/50 border border-white/10 rounded-2xl p-6 space-y-4">
              <h2 class="text-xl font-black uppercase tracking-tight flex items-center gap-2">
                <mat-icon class="text-primary">video_library</mat-icon> Visual Representation
              </h2>
              <div class="aspect-video bg-black rounded-xl border border-white/10 overflow-hidden relative flex items-center justify-center">
                @if (videoUrl()) {
                  <video [src]="videoUrl()" controls class="w-full h-full object-contain"></video>
                } @else if (loadingVideo()) {
                  <div class="flex flex-col items-center justify-center text-center p-8">
                    <div class="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
                    <p class="text-[10px] font-bold uppercase tracking-widest text-zinc-500">{{ videoStatus() }}</p>
                  </div>
                }
              </div>
            </div>
          }
        </div>

        <!-- Live API -->
        <div class="bg-zinc-900/50 border border-white/10 rounded-2xl p-6 flex flex-col">
          <h2 class="text-xl font-black uppercase tracking-tight mb-6 flex items-center gap-2">
            <mat-icon class="text-primary">graphic_eq</mat-icon> Live Conversation
          </h2>
          <div class="flex-grow flex flex-col items-center justify-center space-y-8 p-12 bg-black/40 rounded-xl border border-white/5">
            <div class="relative">
              <div class="w-48 h-48 rounded-full border-2 border-primary/20 flex items-center justify-center">
                <div [class.animate-ping]="isLiveActive()" class="absolute inset-0 rounded-full bg-primary/10"></div>
                <mat-icon class="text-8xl text-primary opacity-80">face</mat-icon>
              </div>
            </div>
            <div class="text-center">
              <h3 class="text-2xl font-black mb-2 uppercase tracking-tight">{{ isLiveActive() ? 'Gemini is Listening' : 'Start Conversation' }}</h3>
              <p class="text-zinc-500 text-xs uppercase tracking-widest">Real-time voice interaction with Gemini 2.5</p>
            </div>
            <button (click)="toggleLive()" [class.bg-red-500]="isLiveActive()" class="px-12 py-4 rounded-full font-black uppercase tracking-widest border-2 border-white/10 hover:bg-white hover:text-black transition-all">
              {{ isLiveActive() ? 'End Session' : 'Connect Live' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Audio {
  private aiService = inject(AiService);

  ttsText = signal('');
  ttsMode = signal<'single' | 'multi'>('single');
  selectedVoice = signal('Kore');
  voice1 = signal('Charon');
  voice2 = signal('Puck');
  loadingTts = signal(false);
  audioUrl = signal('');

  videoUrl = signal('');
  loadingVideo = signal(false);
  videoStatus = signal('');

  isRecording = signal(false);
  transcription = signal('');
  private mediaRecorder: MediaRecorder | null = null;
  private audioChunks: Blob[] = [];

  isLiveActive = signal(false);
  private liveSession: unknown = null;

  async generateSpeech() {
    this.loadingTts.set(true);
    try {
      const ai = this.aiService.createClient();
      
      const config: {
        responseModalities: Modality[];
        speechConfig?: {
          voiceConfig?: {
            prebuiltVoiceConfig: { voiceName: string };
          };
          multiSpeakerVoiceConfig?: {
            speakerVoiceConfigs: {
              speaker: string;
              voiceConfig: { prebuiltVoiceConfig: { voiceName: string } };
            }[];
          };
        };
      } = {
        responseModalities: [Modality.AUDIO],
      };

      if (this.ttsMode() === 'single') {
        config.speechConfig = {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: this.selectedVoice() },
          },
        };
      } else {
        config.speechConfig = {
          multiSpeakerVoiceConfig: {
            speakerVoiceConfigs: [
              {
                speaker: 'Joe',
                voiceConfig: { prebuiltVoiceConfig: { voiceName: this.voice1() } }
              },
              {
                speaker: 'Jane',
                voiceConfig: { prebuiltVoiceConfig: { voiceName: this.voice2() } }
              }
            ]
          }
        };
      }

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ parts: [{ text: this.ttsText() }] }],
        config
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) {
        const blob = this.base64ToBlob(base64Audio, 'audio/wav');
        this.audioUrl.set(URL.createObjectURL(blob));
      }
    } catch (e: unknown) {
      console.error(e);
      const msg = e instanceof Error ? e.message : 'Unknown error';
      alert('Error generating speech: ' + msg);
    } finally {
      this.loadingTts.set(false);
    }
  }

  async toggleRecording() {
    if (this.isRecording()) {
      this.mediaRecorder?.stop();
      this.isRecording.set(false);
    } else {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.mediaRecorder = new MediaRecorder(stream);
      this.audioChunks = [];
      this.mediaRecorder.ondataavailable = (e) => this.audioChunks.push(e.data);
      this.mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(this.audioChunks, { type: 'audio/wav' });
        await this.transcribe(audioBlob);
      };
      this.mediaRecorder.start();
      this.isRecording.set(true);
    }
  }

  async transcribe(blob: Blob) {
    const reader = new FileReader();
    const base64 = await new Promise<string>((resolve) => {
      reader.onload = () => resolve((reader.result as string).split(',')[1]);
      reader.readAsDataURL(blob);
    });

    try {
      const ai = this.aiService.createClient();
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: {
          parts: [
            { inlineData: { data: base64, mimeType: 'audio/wav' } },
            { text: "Transcribe this audio exactly." }
          ]
        }
      });
      this.transcription.set(response.text || '');
    } catch (e: unknown) {
      console.error(e);
      const msg = e instanceof Error ? e.message : 'Unknown error';
      alert('Error transcribing audio: ' + msg);
      this.transcription.set('Transcription failed.');
    }
  }

  async toggleLive() {
    if (this.isLiveActive()) {
      this.liveSession?.close();
      this.isLiveActive.set(false);
    } else {
      // Live API setup would go here - simplified for this demo
      this.isLiveActive.set(true);
      alert('Live API connection initiated (Simulated for this build)');
    }
  }

  async generateVideo(prompt: string) {
    if (!prompt) return;
    
    this.loadingVideo.set(true);
    this.videoStatus.set('Initializing Veo 3.1...');
    this.videoUrl.set('');

    try {
      const ok = await this.aiService.ensureApiKey();
      if (!ok) throw new Error('API Key required for video generation');

      const ai = this.aiService.createClient();
      
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-generate-preview',
        prompt: `Create a visual representation of this text: ${prompt}`,
        config: {
          numberOfVideos: 1,
          resolution: '720p',
          aspectRatio: '16:9'
        }
      });

      while (!operation.done) {
        this.videoStatus.set('Rendering Visuals...');
        await new Promise(r => setTimeout(r, 5000));
        operation = await ai.operations.getVideosOperation({ operation });
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (downloadLink) {
        const res = await fetch(downloadLink, {
          headers: { 'x-goog-api-key': this.aiService.getApiKey() }
        });
        const blob = await res.blob();
        this.videoUrl.set(URL.createObjectURL(blob));
      }
    } catch (e: unknown) {
      console.error(e);
      const msg = e instanceof Error ? e.message : 'Unknown error';
      alert('Error generating video: ' + msg);
    } finally {
      this.loadingVideo.set(false);
    }
  }

  private base64ToBlob(base64: string, type: string) {
    const bin = atob(base64);
    const arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return new Blob([arr], { type });
  }
}
