import {ChangeDetectionStrategy, Component} from '@angular/core';
import {CommonModule} from '@angular/common';
import {MatIconModule} from '@angular/material/icon';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [CommonModule, MatIconModule, RouterLink],
  template: `
    <div class="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden">
      <!-- Hero Background -->
      <div class="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1542310503-603106bc6962?q=80&w=2070&auto=format&fit=crop"
          alt="Angkor Wat"
          class="w-full h-full object-cover opacity-40 scale-105 animate-pulse-slow"
          referrerpolicy="no-referrer"
        />
        <div class="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black"></div>
      </div>

      <!-- Hero Content -->
      <div class="relative z-10 max-w-4xl mx-auto">
        <h1 class="text-4xl md:text-7xl font-black mb-6 tracking-tight leading-none">
          THE INDUSTRY'S BEST <br/>
          <span class="text-primary">RESEARCH TOOL</span>
        </h1>
        <div class="w-full max-w-md mx-auto h-px bg-gradient-to-r from-transparent via-white/30 to-transparent mb-8"></div>
        <p class="text-lg md:text-xl text-zinc-300 mb-10 font-medium tracking-wide">
          Find the perfect shots, create scripts, and share them with your crew
        </p>

        <!-- Search Bar -->
        <div class="relative max-w-2xl mx-auto mb-12 group">
          <div class="absolute inset-y-0 left-4 flex items-center pointer-events-none text-zinc-400 group-focus-within:text-white transition-colors">
            <mat-icon>search</mat-icon>
          </div>
          <input
            type="text"
            placeholder="Search by Film, Actor, Lighting, Set, Location, Etc."
            class="w-full bg-white/10 border border-white/20 rounded-lg py-4 pl-12 pr-12 text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:bg-white/20 transition-all"
          />
          <div class="absolute inset-y-0 right-4 flex items-center text-zinc-400">
            <mat-icon>center_focus_strong</mat-icon>
          </div>
        </div>

        <div class="text-xs font-bold uppercase tracking-[0.3em] text-zinc-500">
          Millions of shots / Thousands of titles / Unlimited inspiration
        </div>
      </div>
    </div>

    <!-- Category Grid Section -->
    <section class="py-24 px-4 md:px-8 bg-black">
      <div class="max-w-7xl mx-auto">
        <div class="flex items-center justify-between mb-12">
          <h2 class="text-2xl font-black">Explore Categories</h2>
          <div class="flex gap-2">
            <button class="p-2 border border-white/10 rounded hover:bg-white/5 transition-colors">
              <mat-icon>chevron_left</mat-icon>
            </button>
            <button class="p-2 border border-white/10 rounded hover:bg-white/5 transition-colors">
              <mat-icon>chevron_right</mat-icon>
            </button>
          </div>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          @for (cat of categories; track cat.name) {
            <a [routerLink]="['/category', cat.id]" class="group relative aspect-square overflow-hidden rounded-lg bg-zinc-900 border border-white/5 hover:border-primary/50 transition-all">
              <img [src]="cat.image" [alt]="cat.name" class="w-full h-full object-cover opacity-50 group-hover:opacity-80 group-hover:scale-110 transition-all duration-500" referrerpolicy="no-referrer">
              <div class="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              <div class="absolute bottom-4 left-4 right-4">
                <div class="text-[10px] font-bold uppercase tracking-widest text-primary mb-1">{{ cat.count }} Items</div>
                <div class="text-sm font-bold uppercase tracking-wider">{{ cat.name }}</div>
              </div>
            </a>
          }
        </div>
      </div>
    </section>

    <!-- Featured Section -->
    <section class="py-24 px-4 md:px-8 bg-zinc-950">
      <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <div class="text-primary font-bold uppercase tracking-widest text-xs mb-4">AI-Powered Production</div>
          <h2 class="text-4xl md:text-5xl font-black mb-6 leading-tight">MASTER YOUR <br/>PRODUCTION WORKFLOW</h2>
          <p class="text-zinc-400 text-lg mb-8 leading-relaxed">
            AEK Audio Script Master 8K now features a complete AI Studio. Generate cinematic images, animate videos with Veo, transcribe audio, and use advanced analysis tools to perfect your vision.
          </p>
          <div class="flex flex-wrap gap-4">
            <button routerLink="/visuals" class="bg-white text-black px-8 py-4 rounded font-bold uppercase tracking-widest hover:bg-primary transition-colors flex items-center gap-2">
              Enter AI Studio <mat-icon>bolt</mat-icon>
            </button>
            <button routerLink="/chat" class="border border-white/20 px-8 py-4 rounded font-bold uppercase tracking-widest hover:bg-white/10 transition-colors flex items-center gap-2">
              Chat with Gemini <mat-icon>chat</mat-icon>
            </button>
          </div>
        </div>
        <div class="relative aspect-video rounded-xl overflow-hidden border border-white/10 shadow-2xl shadow-primary/10">
           <img src="https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=2059&auto=format&fit=crop" alt="Production" class="w-full h-full object-cover" referrerpolicy="no-referrer">
           <div class="absolute inset-0 flex items-center justify-center">
              <button routerLink="/visuals" class="w-20 h-20 bg-primary text-black rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                <mat-icon class="scale-150">auto_awesome</mat-icon>
              </button>
           </div>
        </div>
      </div>
    </section>

    <!-- AI Feature Highlights -->
    <section class="py-24 px-4 md:px-8 bg-black border-t border-white/5">
      <div class="max-w-7xl mx-auto">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="p-8 bg-zinc-900/30 rounded-2xl border border-white/5 hover:border-primary/30 transition-all group">
            <mat-icon class="text-4xl text-primary mb-6 group-hover:scale-110 transition-transform">movie</mat-icon>
            <h3 class="text-xl font-black mb-4 uppercase tracking-tight">Veo Video Generation</h3>
            <p class="text-zinc-500 text-sm leading-relaxed">Animate your photos or generate cinematic videos from text prompts using the latest Veo 3 technology.</p>
          </div>
          <div class="p-8 bg-zinc-900/30 rounded-2xl border border-white/5 hover:border-primary/30 transition-all group">
            <mat-icon class="text-4xl text-primary mb-6 group-hover:scale-110 transition-transform">audio_spark</mat-icon>
            <h3 class="text-xl font-black mb-4 uppercase tracking-tight">Audio Lab</h3>
            <p class="text-zinc-500 text-sm leading-relaxed">Professional Text-to-Speech and high-accuracy audio transcription to streamline your post-production.</p>
          </div>
          <div class="p-8 bg-zinc-900/30 rounded-2xl border border-white/5 hover:border-primary/30 transition-all group">
            <mat-icon class="text-4xl text-primary mb-6 group-hover:scale-110 transition-transform">psychology</mat-icon>
            <h3 class="text-xl font-black mb-4 uppercase tracking-tight">Advanced Analysis</h3>
            <p class="text-zinc-500 text-sm leading-relaxed">Deep image and video understanding with thinking mode and grounding for accurate research.</p>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    @keyframes pulse-slow {
      0%, 100% { transform: scale(1.05); }
      50% { transform: scale(1.1); }
    }
    .animate-pulse-slow {
      animation: pulse-slow 20s ease-in-out infinite;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  categories = [
    { id: 'film', name: 'Film', count: '26', image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=400&h=400&fit=crop' },
    { id: 'news', name: 'News', count: '12', image: 'https://images.unsplash.com/photo-1495020689067-958852a7765e?q=80&w=400&h=400&fit=crop' },
    { id: 'music', name: 'Music', count: '17', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=400&h=400&fit=crop' },
    { id: 'food', name: 'Food', count: '8', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=400&h=400&fit=crop' },
    { id: 'place', name: 'Place', count: '16', image: 'https://images.unsplash.com/photo-1542310503-603106bc6962?q=80&w=400&h=400&fit=crop' },
    { id: 'entertainment', name: 'Entertainment', count: '14', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=400&h=400&fit=crop' },
    { id: 'historical', name: 'Historical', count: '9', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=400&h=400&fit=crop' },
    { id: 'horror', name: 'Horror', count: '15', image: 'https://images.unsplash.com/photo-1505635330303-d3f146aa1644?q=80&w=400&h=400&fit=crop' },
    { id: 'investigation', name: 'Investigation', count: '11', image: 'https://images.unsplash.com/photo-1453722758971-50caa294559d?q=80&w=400&h=400&fit=crop' },
    { id: 'nature', name: 'Nature', count: '24', image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=400&h=400&fit=crop' },
    { id: 'modern', name: 'Modern City', count: '18', image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=400&h=400&fit=crop' },
    { id: 'cartoon', name: 'Cartoon', count: '20', image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=400&h=400&fit=crop' },
  ];
}
