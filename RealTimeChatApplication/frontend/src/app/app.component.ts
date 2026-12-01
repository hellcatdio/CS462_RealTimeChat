import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChangeDetectorRef } from '@angular/core';

type ChatEvent =
  | { type: 'message'; username: string; room: string; text: string; timestamp: string }
  | { type: 'system'; text: string; timestamp: string }
  | { type: 'users'; room: string; users: string[] };

interface DisplayMessage {
  kind: 'message' | 'system';
  username?: string;
  text: string;
  timestamp: string;
  mine?: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnDestroy {
  private readonly serverAddress = 'localhost:8000';

  usernameInput = '';
  username = '';
  selectedRoom = 'general';
  draft = '';
  connected = false;
  connecting = false;
  connectionError = '';
  messages: DisplayMessage[] = [];
  users: string[] = [];
  private socket?: WebSocket;

  constructor(private cdr: ChangeDetectorRef) {}

  readonly rooms = [
    { name: 'general', description: 'Everyday conversation', icon: '✳' },
    { name: 'gaming', description: 'Games and everything around them', icon: '⌘' },
    { name: 'study', description: 'Study groups and coursework', icon: '▤' }
  ];

  joinChat(): void {
    const cleanedName = this.usernameInput.trim();
    if (!cleanedName) {
      this.connectionError = 'Please enter a username to continue.';
      return;
    }
    this.username = cleanedName.slice(0, 24);
    this.connectToRoom(this.selectedRoom);
  }

  connectToRoom(room: string): void {
    this.socket?.close();
    this.selectedRoom = room;
    this.messages = [];
    this.users = [];
    this.connected = false;
    this.connecting = true;
    this.connectionError = '';

    const url = `ws://${this.serverAddress}/ws/${encodeURIComponent(this.username)}/${encodeURIComponent(room)}`;
    const connection = new WebSocket(url);
    this.socket = connection;

    connection.onopen = () => {
      if (this.socket !== connection) return;
      this.connected = true;
      this.connecting = false;
      this.cdr.detectChanges();
    };

    connection.onmessage = (event: MessageEvent<string>) => {
      if (this.socket !== connection) return;
      try {
        const data = JSON.parse(event.data) as ChatEvent;
        this.handleServerEvent(data);
      } catch {
        console.warn('Received an invalid message from the chat server.');
      }
      this.cdr.detectChanges();
    };

    connection.onerror = () => {
      if (this.socket !== connection) return;
      this.connectionError = 'Could not connect. Check that the Python server is running.';
      this.cdr.detectChanges();
    };

    connection.onclose = () => {
      if (this.socket !== connection) return;
      this.connected = false;
      this.connecting = false;
      this.cdr.detectChanges();
    };
  }

  private handleServerEvent(event: ChatEvent): void {
    if (event.type === 'users') {
      this.users = event.users;
      return;
    }

    if (event.type === 'system') {
      this.messages = [...this.messages, {
        kind: 'system',
        text: event.text,
        timestamp: event.timestamp
      }];
      return;
    }

    if (event.type === 'message') {
      this.messages = [...this.messages, {
        kind: 'message',
        username: event.username,
        text: event.text,
        timestamp: event.timestamp,
        mine: event.username === this.username
      }];
    }
  }

  sendMessage(): void {
    const text = this.draft.trim();
    if (!text || !this.connected || this.socket?.readyState !== WebSocket.OPEN) return;

    this.socket.send(JSON.stringify({ type: 'message', text }));
    this.draft = '';
  }

  onMessageKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.sendMessage();
    }
  }

  leaveChat(): void {
    this.socket?.close();
    this.socket = undefined;
    this.connected = false;
    this.connecting = false;
    this.username = '';
    this.messages = [];
    this.users = [];
  }

  formatTime(value: string): string {
    return new Date(value).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  ngOnDestroy(): void {
    this.socket?.close();
  }
}
