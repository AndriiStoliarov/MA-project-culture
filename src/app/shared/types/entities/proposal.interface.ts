export type ProposalStatus = 'pending' | 'accepted' | 'declined';

export interface Proposal {
  id?: number;
  request_id?: string;
  price_cents: number;
  phone_number: string;
  description: string;
  status?: ProposalStatus;
}
