import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Send, Bot } from "lucide-react";
import { useState } from "react";

export default function Messages() {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! How can I assist you with your financial planning today?", sender: "bot", time: "10:00 AM" },
    { id: 2, text: "I need help understanding my retirement options", sender: "user", time: "10:01 AM" },
    { id: 3, text: "I'd be happy to help! Let me gather some information. What's your current age and target retirement age?", sender: "bot", time: "10:01 AM" },
  ]);

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Messages & Chatbot</h1>
        <p className="text-muted-foreground mt-1">Chat with our AI assistant or team members</p>
      </div>

      <Card className="h-[calc(100vh-240px)] flex flex-col">
        <div className="p-4 border-b border-border bg-muted/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center">
              <Bot className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold">Financial Planning Assistant</h3>
              <p className="text-sm text-muted-foreground">Online</p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[70%] rounded-2xl px-4 py-3 ${
                  message.sender === "user"
                    ? "bg-gradient-primary text-white"
                    : "bg-muted"
                }`}
              >
                <p className="text-sm">{message.text}</p>
                <p className={`text-xs mt-1 ${
                  message.sender === "user" ? "text-primary-foreground/70" : "text-muted-foreground"
                }`}>
                  {message.time}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-border">
          <div className="flex gap-2">
            <Input
              placeholder="Type your message..."
              className="flex-1"
              onKeyPress={(e) => {
                if (e.key === "Enter") {
                  // Handle send
                }
              }}
            />
            <Button className="bg-gradient-primary hover:opacity-90">
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
