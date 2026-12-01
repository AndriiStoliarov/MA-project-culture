import { Component, Input } from '@angular/core';

import { NeedService } from '../../services';
import { Proposal, ProposalStatus } from '../../types';

@Component({
  selector: 'app-proposal',
  templateUrl: './proposal.component.html',
  styleUrls: ['./proposal.component.css'],
})
export class ProposalComponent {
  @Input() userProposal!: Proposal;
  isUpdating = false;

  constructor(private needService: NeedService) {}

  get currentStatus(): ProposalStatus {
    return this.userProposal?.status || 'pending';
  }

  setStatus(status: ProposalStatus): void {
    if (!this.userProposal || this.isUpdating) {
      return;
    }

    if (!this.userProposal.id) {
      this.userProposal.status = status;
      return;
    }

    this.isUpdating = true;
    this.needService.updateStatus(this.userProposal.id, status).subscribe({
      next: (updated) => {
        this.userProposal.status = updated?.status || status;
        this.isUpdating = false;
      },
      error: () => {
        this.isUpdating = false;
      },
    });
  }
}
