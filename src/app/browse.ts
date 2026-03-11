import {ChangeDetectionStrategy, Component} from '@angular/core';
import {CommonModule} from '@angular/common';
import {MatIconModule} from '@angular/material/icon';

@Component({
  selector: 'app-browse',
  imports: [CommonModule, MatIconModule],
  template: `
    <div class="px-4 md:px-8 py-12">
      <div class="max-w-7xl mx-auto">
        <div class="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
          <div>
            <h1 class="text-4xl font-black mb-2">BROWSE SHOTS</h1>
            <p class="text-zinc-500">Explore millions of cinematic frames for inspiration.</p>
          </div>
          <div class="flex gap-4">
            <div class="flex items-center gap-2 bg-zinc-900 border border-white/10 rounded-lg px-4 py-2">
              <span class="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Sort By:</span>
              <select class="bg-transparent text-xs font-bold uppercase focus:outline-none">
                <option>Recent</option>
                <option>Popular</option>
                <option>A-Z</option>
              </select>
            </div>
            <button class="bg-white text-black px-6 py-2 rounded font-bold uppercase tracking-widest text-xs hover:bg-primary transition-colors">
              Filters
            </button>
          </div>
        </div>

        <!-- Alphabet Filter -->
        <div class="flex flex-wrap gap-x-4 gap-y-2 mb-12 text-[10px] font-bold uppercase tracking-widest text-zinc-500 border-b border-white/10 pb-4">
          @for (letter of alphabet; track letter) {
            <a href="#" class="hover:text-white transition-colors">{{ letter }}</a>
          }
          <span class="text-white">/ ALL</span>
        </div>

        <!-- Shot Grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          @for (shot of shots; track shot.id) {
            <div class="group cursor-pointer">
              <div class="aspect-video rounded-lg overflow-hidden bg-zinc-900 border border-white/5 relative mb-3">
                <img [src]="shot.image" [alt]="shot.title" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerpolicy="no-referrer">
                <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                  <button class="w-10 h-10 bg-white text-black rounded-full flex items-center justify-center hover:bg-primary transition-colors">
                    <mat-icon>visibility</mat-icon>
                  </button>
                  <button class="w-10 h-10 bg-white/20 text-white rounded-full flex items-center justify-center hover:bg-white/40 transition-colors">
                    <mat-icon>add</mat-icon>
                  </button>
                </div>
              </div>
              <div class="flex justify-between items-start">
                <div>
                  <h3 class="text-xs font-bold uppercase tracking-wider mb-1">{{ shot.title }}</h3>
                  <p class="text-[10px] text-zinc-500 uppercase tracking-widest">{{ shot.director }} / {{ shot.year }}</p>
                </div>
                <button class="text-zinc-600 hover:text-white transition-colors">
                  <mat-icon class="text-sm">more_vert</mat-icon>
                </button>
              </div>
            </div>
          }
        </div>

        <div class="mt-24 flex justify-center">
          <button class="border border-white/10 px-12 py-4 rounded font-bold uppercase tracking-[0.3em] text-xs hover:bg-white/5 transition-colors">
            Load More Inspiration
          </button>
        </div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Browse {
  alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  shots = [
    { id: 1, title: 'The Lost Temple', director: 'Sokha Mean', year: '2024', image: 'https://images.unsplash.com/photo-1542310503-603106bc6962?q=80&w=600&h=400&fit=crop' },
    { id: 2, title: 'Urban Jungle', director: 'Dara Vong', year: '2023', image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=600&h=400&fit=crop' },
    { id: 3, title: 'Golden Hour', director: 'Bopha Chan', year: '2024', image: 'https://images.unsplash.com/photo-1470252649358-969e7c7d1b99?q=80&w=600&h=400&fit=crop' },
    { id: 4, title: 'Ancient Echoes', director: 'Narith Keo', year: '2022', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=600&h=400&fit=crop' },
    { id: 5, title: 'Neon Nights', director: 'Serey Roth', year: '2024', image: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=600&h=400&fit=crop' },
    { id: 6, title: 'Silent Forest', director: 'Vanna Ly', year: '2023', image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=600&h=400&fit=crop' },
    { id: 7, title: 'Ocean Deep', director: 'Piseth Sam', year: '2024', image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?q=80&w=600&h=400&fit=crop' },
    { id: 8, title: 'Mountain High', director: 'Chavy Heng', year: '2023', image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=600&h=400&fit=crop' },
  ];
}
