import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';

/**
 * High-performance queue view.
 * In production replace with AG Grid (server-side model) + virtual scrolling.
 * Current version uses Material table + signals for demo speed.
 */
@Component({
  selector: 'app-queue-table',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatTableModule, MatButtonModule],
  template: `
    <mat-card class="bg-zinc-900 border border-zinc-800">
      <mat-card-header class="px-4 pt-4">
        <mat-card-title class="text-base">Retail Sales Queue • 7 waiting • SLA 92%</mat-card-title>
      </mat-card-header>

      <mat-card-content class="p-0">
        <table class="w-full text-sm">
          <thead class="text-left text-zinc-400 border-b border-zinc-800 bg-zinc-950">
            <tr>
              <th class="px-4 py-2 font-normal">From</th>
              <th class="px-4 py-2 font-normal">Wait</th>
              <th class="px-4 py-2 font-normal">Skill</th>
              <th class="px-4 py-2 font-normal">Priority</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            @for (q of queueItems; track q.id) {
              <tr class="border-b border-zinc-800 hover:bg-zinc-950">
                <td class="px-4 py-2.5">{{ q.from }}</td>
                <td class="px-4 py-2.5 tabular-nums text-amber-400">{{ q.wait }}s</td>
                <td class="px-4 py-2.5"><span class="px-2 py-px bg-zinc-800 rounded text-xs">{{ q.skill }}</span></td>
                <td class="px-4 py-2.5">{{ q.priority }}</td>
                <td class="px-4 py-1 text-right">
                  <button mat-stroked-button (click)="pickUp(q)">PICK UP</button>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </mat-card-content>
    </mat-card>
  `,
})
export class QueueTableComponent {
  queueItems = [
    { id: 'i1', from: '+91 98200 11223', wait: 52, skill: 'en_sales', priority: 'HIGH' },
    { id: 'i2', from: 'WhatsApp • +91 77100 44556', wait: 31, skill: 'hi_support', priority: 'NORMAL' },
    { id: 'i3', from: 'email@customer.in', wait: 18, skill: 'en_sales', priority: 'NORMAL' },
  ];

  pickUp(item: any) {
    alert(`Picked up ${item.from} (would create Interaction + assign in real backend + WS push)`);
  }
}
