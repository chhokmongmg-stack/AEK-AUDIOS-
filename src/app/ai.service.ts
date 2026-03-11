import {Injectable, signal} from '@angular/core';
import {GoogleGenAI} from '@google/genai';

@Injectable({
  providedIn: 'root'
})
export class AiService {
  private hasKey = signal(false);

  constructor() {
    this.checkApiKey();
  }

  async checkApiKey() {
    if (typeof window !== 'undefined' && (window as any).aistudio) {
      const selected = await (window as any).aistudio.hasSelectedApiKey();
      this.hasKey.set(selected);
    }
  }

  async ensureApiKey(): Promise<boolean> {
    if (typeof window === 'undefined') return false;
    if (this.hasKey()) return true;

    if ((window as any).aistudio) {
      await (window as any).aistudio.openSelectKey();
      this.hasKey.set(true);
      return true;
    }
    return false;
  }

  resetApiKey() {
    this.hasKey.set(false);
  }

  getApiKey(): string {
    const win = typeof window !== 'undefined' ? (window as any) : null;
    if (win && win.process && win.process.env && win.process.env.API_KEY) {
      return win.process.env.API_KEY;
    }
    
    // Try to access process dynamically to avoid bundler replacement
    try {
      const p = new Function('return process')();
      if (p && p.env && p.env.API_KEY) {
        return p.env.API_KEY;
      }
    } catch (e) {}

    return typeof GEMINI_API_KEY !== 'undefined' ? GEMINI_API_KEY : '';
  }

  createClient() {
    return new GoogleGenAI({ apiKey: this.getApiKey() });
  }
}
