import { Injectable, signal, computed } from '@angular/core';

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  date: Date;
  status: 'unread' | 'read' | 'replied';
  priority: 'low' | 'medium' | 'high';
}

@Injectable({
  providedIn: 'root'
})
export class MessageService {
  private readonly MESSAGES_STORAGE_KEY = 'webdream_contact_messages';
  
  private messages = signal<ContactMessage[]>(this.loadMessages());

  // Computed properties for easy access
  unreadCount = computed(() => 
    this.messages().filter(msg => msg.status === 'unread').length
  );

  recentMessages = computed(() => 
    this.messages()
      .sort((a, b) => b.date.getTime() - a.date.getTime())
      .slice(0, 5)
  );

  private loadMessages(): ContactMessage[] {
    if (typeof window !== 'undefined' && window.localStorage) {
      const stored = localStorage.getItem(this.MESSAGES_STORAGE_KEY);
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          return parsed.map((msg: any) => ({
            ...msg,
            date: new Date(msg.date)
          }));
        } catch (error) {
          console.warn('Error parsing stored messages:', error);
        }
      }
    }
    return [];
  }

  private saveMessages(): void {
    if (typeof window !== 'undefined' && window.localStorage) {
      try {
        localStorage.setItem(this.MESSAGES_STORAGE_KEY, JSON.stringify(this.messages()));
      } catch (error) {
        console.warn('Error saving messages:', error);
      }
    }
  }

  getMessages() {
    return this.messages.asReadonly();
  }

  addMessage(messageData: Omit<ContactMessage, 'id' | 'date' | 'status' | 'priority'>) {
    const newMessage: ContactMessage = {
      ...messageData,
      id: Date.now(),
      date: new Date(),
      status: 'unread',
      priority: this.determinePriority(messageData.subject, messageData.message)
    };
    
    this.messages.update(messages => [...messages, newMessage]);
    this.saveMessages();
  }

  markAsRead(id: number) {
    this.messages.update(messages => 
      messages.map(msg => 
        msg.id === id ? { ...msg, status: 'read' as const } : msg
      )
    );
    this.saveMessages();
  }

  markAsReplied(id: number) {
    this.messages.update(messages => 
      messages.map(msg => 
        msg.id === id ? { ...msg, status: 'replied' as const } : msg
      )
    );
    this.saveMessages();
  }

  deleteMessage(id: number) {
    this.messages.update(messages => 
      messages.filter(msg => msg.id !== id)
    );
    this.saveMessages();
  }

  getUnreadCount() {
    return this.unreadCount();
  }

  getRecentMessages() {
    return this.recentMessages();
  }

  private determinePriority(subject: string, message: string): 'low' | 'medium' | 'high' {
    const urgentKeywords = ['urgent', 'asap', 'emergency', 'critical', 'important', 'deadline'];
    const businessKeywords = ['project', 'business', 'commercial', 'enterprise', 'partnership'];
    
    const text = (subject + ' ' + message).toLowerCase();
    
    if (urgentKeywords.some(keyword => text.includes(keyword))) {
      return 'high';
    }
    
    if (businessKeywords.some(keyword => text.includes(keyword))) {
      return 'medium';
    }
    
    return 'low';
  }
}
