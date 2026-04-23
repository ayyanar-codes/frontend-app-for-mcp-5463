import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ChatService } from '../chat.service';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './chat.component.html'
})
export class ChatComponent {
  message = 'show leave balance';
  messages: any[] = [];

  constructor(private chatService: ChatService) { }

  send() {
    if (!this.message.trim()) return;

    this.chatService.ask(this.message).subscribe((res: any) => {
      this.messages.push({
        user: this.message,
        bot: res.answer
      });

      this.message = '';
    });
  }
}