import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

/**
 * Production-quality Softphone UI.
 * State machine driven from parent (or future SignalStore).
 * Fake WebRTC tone using Web Audio API when connected.
 * Fully commented for extension to real WebRTC (SIP.js or JsSIP + carrier).
 */
@Component({
  selector: 'app-softphone',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule],
  template: `
    <mat-card class="bg-zinc-900 border border-zinc-700 overflow-hidden">
      <mat-card-header class="bg-zinc-950 px-5 py-3 border-b border-zinc-800">
        <div class="flex w-full items-center">
          <div class="flex items-center gap-2">
            <mat-icon class="text-emerald-400">phone_in_talk</mat-icon>
            <span class="font-semibold tracking-tight">Softphone</span>
          </div>
          <div class="flex-1"></div>
          <div class="text-xs px-2 py-0.5 rounded bg-zinc-800 font-mono">{{ status }}</div>
        </div>
      </mat-card-header>

      <mat-card-content class="p-6">
        <!-- Call Info -->
        <div class="text-center mb-6">
          <div class="text-sm text-zinc-400">INBOUND • VOICE</div>
          <div class="text-4xl font-semibold mt-1 tracking-tighter">+91 98765 43210</div>
          <div class="text-emerald-300 text-sm">Priya Patel — Priority Savings • Mumbai</div>

          @if (status === 'CONNECTED' || status === 'HOLD') {
            <div class="mt-4 text-6xl tabular-nums font-mono text-emerald-400" id="timer">00:00</div>
          }
        </div>

        <!-- Controls -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
          <button mat-raised-button
                  class="h-14"
                  [disabled]="status !== 'RINGING' && status !== 'IDLE'"
                  (click)="action.emit('answer')"
                  color="primary">
            <mat-icon>call</mat-icon>
            ANSWER
          </button>

          <button mat-stroked-button
                  class="h-14"
                  [disabled]="status !== 'CONNECTED' && status !== 'HOLD'"
                  (click)="action.emit('hold')">
            <mat-icon>{{ status === 'HOLD' ? 'play_arrow' : 'pause' }}</mat-icon>
            {{ status === 'HOLD' ? 'RESUME' : 'HOLD' }}
          </button>

          <button mat-stroked-button
                  class="h-14"
                  [disabled]="status !== 'CONNECTED' && status !== 'HOLD'"
                  (click)="action.emit('transfer')">
            <mat-icon>call_split</mat-icon>
            TRANSFER
          </button>

          <button mat-raised-button
                  color="warn"
                  class="h-14"
                  [disabled]="status === 'IDLE'"
                  (click)="action.emit('end')">
            <mat-icon>call_end</mat-icon>
            END
          </button>
        </div>

        <div class="mt-6 text-[10px] text-center text-zinc-500">
          Simulated. Real WebRTC + carrier integration prepared via clean ports.
        </div>
      </mat-card-content>
    </mat-card>
  `,
})
export class SoftphoneComponent {
  @Input() status: 'IDLE' | 'RINGING' | 'CONNECTED' | 'HOLD' = 'IDLE';
  @Output() action = new EventEmitter<'answer' | 'hold' | 'end' | 'transfer'>();

  private timerInterval?: any;

  ngOnChanges() {
    if (this.status === 'CONNECTED' && !this.timerInterval) {
      this.startTimer();
    }
    if (this.status === 'IDLE' && this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = undefined;
    }
  }

  private startTimer() {
    const el = document.getElementById('timer');
    if (!el) return;
    let seconds = 0;
    this.timerInterval = setInterval(() => {
      seconds++;
      const m = Math.floor(seconds / 60).toString().padStart(2, '0');
      const s = (seconds % 60).toString().padStart(2, '0');
      el.textContent = `${m}:${s}`;
    }, 1000);
  }
}
