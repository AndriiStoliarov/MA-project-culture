import { Component, EventEmitter, Input, Output } from '@angular/core';

import { Post } from '../../types';

@Component({
  selector: 'app-post',
  templateUrl: './post.component.html',
  styleUrls: ['./post.component.css'],
})
export class PostComponent {
  @Input() post!: Post;
  @Input() canToggleStatus = false;
  @Output() statusChange = new EventEmitter<string>();
  imageError = false;

  get isClosed(): boolean {
    return this.post?.status === 'closed';
  }

  onToggleStatus(): void {
    const nextStatus = this.isClosed ? 'open' : 'closed';
    this.statusChange.emit(nextStatus);
  }

  get statusLabel(): string {
    return this.isClosed ? 'закрито' : 'активно';
  }

  get statusClass(): 'status-closed' | 'status-active' {
    return this.isClosed ? 'status-closed' : 'status-active';
  }
}
