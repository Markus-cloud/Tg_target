import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Upload, Send, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useTranslate } from "@/i18n";

export default function BroadcastForm() {
  const { t } = useTranslate();
  const [message, setMessage] = useState("");
  const [targetType, setTargetType] = useState("users");
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const [recipientCount, setRecipientCount] = useState(0);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file.name);
      setRecipientCount(Math.floor(Math.random() * 500) + 50);
      console.log("File uploaded:", file.name);
    }
  };

  const handleSend = () => {
    console.log("Sending broadcast:", { message, targetType, recipients: recipientCount });
  };

  return (
    <Card className="p-6">
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold mb-4" data-testid="text-broadcast-title">{t.broadcasting.form.title}</h3>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <Label data-testid="text-label-target-type">{t.broadcasting.form.targetType}</Label>
              <RadioGroup value={targetType} onValueChange={setTargetType}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="users" id="users" data-testid="radio-users" />
                  <Label htmlFor="users" className="font-normal cursor-pointer">{t.broadcasting.form.users}</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="chats" id="chats" data-testid="radio-chats" />
                  <Label htmlFor="chats" className="font-normal cursor-pointer">{t.broadcasting.form.channels}</Label>
                </div>
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label htmlFor="recipients" data-testid="text-label-recipients">{t.broadcasting.form.uploadList}</Label>
              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover-elevate active-elevate-2">
                <input
                  id="recipients"
                  type="file"
                  accept=".txt,.csv"
                  onChange={handleFileUpload}
                  className="hidden"
                  data-testid="input-file-upload"
                />
                <label htmlFor="recipients" className="cursor-pointer">
                  <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">
                    {uploadedFile ? (
                      <span className="text-foreground font-medium" data-testid="text-uploaded-file">{uploadedFile}</span>
                    ) : (
                      t.broadcasting.form.uploadHelp
                    )}
                  </p>
                </label>
              </div>
              {recipientCount > 0 && (
                <div className="flex items-center gap-2 mt-2">
                  <Badge variant="secondary" className="flex items-center gap-1" data-testid="badge-recipient-count">
                    <Users className="w-3 h-3" />
                    {recipientCount} получателей загружено
                  </Badge>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="message" data-testid="text-label-message">{t.broadcasting.form.message}</Label>
              <Textarea
                id="message"
                placeholder={t.broadcasting.form.messagePlaceholder}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={6}
                data-testid="textarea-message"
              />
              <p className="text-xs text-muted-foreground" data-testid="text-char-count">
                {message.length} символов
              </p>
            </div>
          </div>
        </div>

        <Button 
          onClick={handleSend} 
          className="w-full" 
          disabled={!message || recipientCount === 0}
          data-testid="button-send-broadcast"
        >
          <Send className="w-4 h-4 mr-2" />
          {t.broadcasting.form.sendButton}
        </Button>
      </div>
    </Card>
  );
}
