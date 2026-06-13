import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { InteractionDto, QueueStats } from '@mpower-platform/shared';

const API = '/api/v1/cc';

@Injectable({ providedIn: 'root' })
export class ContactCenterService {
  private http = inject(HttpClient);

  async getQueues(): Promise<any[]> {
    return firstValueFrom(this.http.get<any[]>(`${API}/queues`));
  }

  async simulateInbound(): Promise<InteractionDto> {
    return firstValueFrom(this.http.post<InteractionDto>(`${API}/demo/simulate-inbound`, {}));
  }

  async answer(id: string) {
    return firstValueFrom(this.http.post(`${API}/interactions/${id}/answer`, {}));
  }

  async end(id: string) {
    return firstValueFrom(this.http.post(`${API}/interactions/${id}/end`, {}));
  }
}
