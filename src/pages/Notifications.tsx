import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bell, CheckCheck, Trash2 } from "lucide-react";

const notifications = [
  { id: 1, title: "New lead assigned", message: "John Smith has been assigned to you", time: "5 minutes ago", read: false, type: "info" },
  { id: 2, title: "Task deadline approaching", message: "Follow up with Sarah Johnson is due tomorrow", time: "1 hour ago", read: false, type: "warning" },
  { id: 3, title: "Call completed", message: "Your call with Michael Brown has been logged", time: "2 hours ago", read: true, type: "success" },
  { id: 4, title: "Document uploaded", message: "Financial plan for Emily Davis has been uploaded", time: "3 hours ago", read: true, type: "info" },
  { id: 5, title: "Payment received", message: "Payment of $5,000 received from Robert Wilson", time: "Yesterday", read: true, type: "success" },
];

const typeColors: Record<string, string> = {
  "info": "bg-primary/10 text-primary",
  "warning": "bg-accent/10 text-accent",
  "success": "bg-success/10 text-success",
};

export default function Notifications() {
  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Notifications</h1>
          <p className="text-muted-foreground mt-1">Stay updated with your important alerts</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <CheckCheck className="h-4 w-4 mr-2" />
            Mark all as read
          </Button>
          <Button variant="outline" size="sm">
            <Trash2 className="h-4 w-4 mr-2" />
            Clear all
          </Button>
        </div>
      </div>

      <div className="space-y-3">
        {notifications.map((notification) => (
          <Card 
            key={notification.id} 
            className={`p-4 hover:shadow-elegant transition-shadow ${!notification.read ? 'border-l-4 border-l-primary' : ''}`}
          >
            <div className="flex items-start gap-4">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${typeColors[notification.type]}`}>
                <Bell className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-foreground">{notification.title}</h3>
                  {!notification.read && (
                    <Badge className="bg-primary text-primary-foreground">New</Badge>
                  )}
                </div>
                <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                <p className="text-xs text-muted-foreground mt-2">{notification.time}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
