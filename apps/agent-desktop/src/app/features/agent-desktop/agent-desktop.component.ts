import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatTableModule } from '@angular/material/table';

import { SoftphoneComponent } from './softphone/softphone.component';
import { QueueTableComponent } from './queue-table/queue-table.component';
import { PresenceService } from '../../core/presence.service';
import { ContactCenterService } from '../../core/contact-center.service';

/**
 * Main Agent Desktop container.
 * Production-grade layout using Angular Material + Tailwind.
 * Demonstrates: signals, realtime-ready presence, simulation, enterprise UX.
 */
@Component({
  selector: 'app-agent-desktop',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatTableModule,
    SoftphoneComponent,
    QueueTableComponent,
  ],
  template: `
    <div class="max-w-[1400px] mx-auto space-y-6">
      <!-- Header -->
      <div class="flex items-end justify-between">
        <div>
          <div class="uppercase text-emerald-400 text-xs tracking-[3px]">LIVE — DEMO MODE</div>
          <h1 class="text-3xl font-semibold tracking-tighter">Agent Desktop • Rahul Verma</h1>
          <div class="text-zinc-400 mt-0.5">Acme Bank India • Retail Sales • IST</div>
        </div>

        <div class="flex items-center gap-3">
          <div class="px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-sm flex items-center gap-2">
            <div class="w-2 h-2 rounded-full animate-pulse"
                 [class.bg-emerald-400]="myStatus() === 'AVAILABLE'"
                 [class.bg-amber-400]="myStatus() !== 'AVAILABLE'"></div>
            {{ myStatus() }}
          </div>

          <button mat-raised-button color="primary" (click)="simulateInbound()">
            <mat-icon>call</mat-icon>
            SIMULATE INBOUND CALL
          </button>
        </div>
      </div>

      <!-- Stats Row -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <mat-card class="bg-zinc-900 border border-zinc-800">
          <mat-card-content class="p-4">
            <div class="text-xs text-zinc-400">TODAY'S CALLS</div>
            <div class="text-4xl font-semibold mt-1">47</div>
            <div class="text-emerald-400 text-sm">+12% vs yesterday</div>
          </mat-card-content>
        </mat-card>
        <mat-card class="bg-zinc-900 border border-zinc-800">
          <mat-card-content class="p-4">
            <div class="text-xs text-zinc-400">AVG HANDLE TIME</div>
            <div class="text-4xl font-semibold mt-1">4m 12s</div>
            <div class="text-amber-400 text-sm">Within SLA</div>
          </mat-card-content>
        </mat-card>
        <mat-card class="bg-zinc-900 border border-zinc-800">
          <mat-card-content class="p-4">
            <div class="text-xs text-zinc-400">QUEUE WAITING</div>
            <div class="text-4xl font-semibold mt-1">{{ queueWaiting() }}</div>
            <div class="text-zinc-400 text-sm">Longest: {{ longestWait() }}s</div>
          </mat-card-content>
        </mat-card>
        <mat-card class="bg-zinc-900 border border-zinc-800">
          <mat-card-content class="p-4">
            <div class="text-xs text-zinc-400">AI SUGGESTIONS USED</div>
            <div class="text-4xl font-semibold mt-1">31</div>
            <div class="text-emerald-400 text-sm">66% acceptance</div>
          </mat-card-content>
        </mat-card>
      </div>

      <!-- Core Two Column -->
      <div class="grid grid-cols-1 xl:grid-cols-5 gap-6">
        <!-- Softphone (Primary) -->
        <div class="xl:col-span-2">
          <app-softphone
            [status]="phoneState()"
            (answer)="onPhoneAction('answer')"
            (hold)="onPhoneAction('hold')"
            (end)="onPhoneAction('end')"
            (transfer)="onPhoneAction('transfer')"
          ></app-softphone>
        </div>

        <!-- Queue & Presence -->
        <div class="xl:col-span-3 space-y-6">
          <app-queue-table></app-queue-table>

          <mat-card class="bg-zinc-900 border border-zinc-800">
            <mat-card-header class="px-4 pt-4">
              <mat-card-title class="text-base">Team Presence (Tenant Scoped)</mat-card-title>
            </mat-card-header>
            <mat-card-content class="p-4">
              <div class="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                @for (agent of teamPresence(); track agent.agentId) {
                  <div class="flex items-center gap-2 rounded border border-zinc-800 px-3 py-2 bg-zinc-950">
                    <div class="font-medium">{{ agent.displayName }}</div>
                    <div class="ml-auto px-2 py-px text-[10px] rounded"
                         [class.bg-emerald-900]="agent.status === 'AVAILABLE'"
                         [class.text-emerald-400]="agent.status === 'AVAILABLE'">
                      {{ agent.status }}
                    </div>
                  </div>
                }
              </div>
            </mat-card-content>
          </mat-card>
        </div>
      </div>

      <div class="text-[10px] text-center text-zinc-500 pt-4">
        This is a high-fidelity production-grade vertical slice. All state is in-memory + signals.
        Real backend (Nest + Prisma + Redis + WS) integration prepared in Phase 1/2.
      </div>
    </div>
  `,
})
export class AgentDesktopComponent {
  private presence = inject(PresenceService);
  private cc = inject(ContactCenterService);

  myStatus = signal<'AVAILABLE' | 'BUSY' | 'ON_HOLD' | 'AFTER_CALL_WORK'>('AVAILABLE');
  phoneState = signal<'IDLE' | 'RINGING' | 'CONNECTED' | 'HOLD'>('IDLE');
  queueWaiting = signal(7);
  longestWait = signal(48);
  queues = signal<any[]>([]);

  teamPresence = this.presence.getTeamPresence;

  async ngOnInit() {
    try {
      const qs = await this.cc.getQueues();
      this.queues.set(qs);
      if (qs[0]) {
        this.queueWaiting.set(qs[0].waiting || 7);
        this.longestWait.set(qs[0].longestWaitSeconds || 48);
      }
    } catch {}
  }

  async simulateInbound() {
    this.phoneState.set('RINGING');
    try {
      const interaction = await this.cc.simulateInbound();
      // In a full app we would listen to WS for updates instead of timeout
      setTimeout(() => {
        if (this.phoneState() === 'RINGING') {
          this.phoneState.set('CONNECTED');
          this.myStatus.set('BUSY');
          this.queueWaiting.update(v => Math.max(0, v - 1));
        }
      }, 1400);
    } catch (e) {
      // Fallback to local simulation if API not reachable
      setTimeout(() => {
        if (this.phoneState() === 'RINGING') {
          this.phoneState.set('CONNECTED');
          this.myStatus.set('BUSY');
        }
      }, 1400);
    }
  }

  onPhoneAction(action: string) {
    switch (action) {
      case 'answer':
        this.phoneState.set('CONNECTED');
        this.myStatus.set('BUSY');
        break;
      case 'hold':
        this.phoneState.set(this.phoneState() === 'HOLD' ? 'CONNECTED' : 'HOLD');
        break;
      case 'end':
        this.phoneState.set('IDLE');
        this.myStatus.set('AFTER_CALL_WORK');
        // Simulate ACW then ready
        setTimeout(() => this.myStatus.set('AVAILABLE'), 6500);
        break;
      case 'transfer':
        alert('Transfer dialog would open (search agents/queues + confirm). Phase 2 complete flow.');
        this.phoneState.set('IDLE');
        this.myStatus.set('AVAILABLE');
        break;
    }
  }
}
