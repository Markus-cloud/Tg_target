import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Search, Download } from "lucide-react";
import { useTranslate } from "@/i18n";

export default function AudienceParsingForm() {
  const { t } = useTranslate();
  const [channels, setChannels] = useState("");
  const [filterLikes, setFilterLikes] = useState(true);
  const [filterComments, setFilterComments] = useState(true);

  const handleParse = () => {
    console.log("Parsing audience with filters:", { channels, filterLikes, filterComments });
  };

  const handleExport = () => {
    console.log("Exporting parsed audience");
  };

  return (
    <Card className="p-6">
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold mb-4" data-testid="text-audience-title">{t.audienceParsing.form.title}</h3>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="channels" data-testid="text-label-channels">{t.audienceParsing.form.channelList}</Label>
              <Textarea
                id="channels"
                placeholder={t.audienceParsing.form.channelListPlaceholder}
                value={channels}
                onChange={(e) => setChannels(e.target.value)}
                rows={6}
                data-testid="textarea-channels"
              />
              <p className="text-xs text-muted-foreground" data-testid="text-channels-count">
                {channels.split('\n').filter(line => line.trim()).length} каналов
              </p>
            </div>

            <div className="space-y-3">
              <Label data-testid="text-label-criteria">{t.audienceParsing.form.engagement}</Label>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="likes"
                    checked={filterLikes}
                    onCheckedChange={(checked) => setFilterLikes(checked as boolean)}
                    data-testid="checkbox-likes"
                  />
                  <Label htmlFor="likes" className="font-normal cursor-pointer">
                    {t.audienceParsing.form.usersWhoReact}
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="comments"
                    checked={filterComments}
                    onCheckedChange={(checked) => setFilterComments(checked as boolean)}
                    data-testid="checkbox-comments"
                  />
                  <Label htmlFor="comments" className="font-normal cursor-pointer">
                    {t.audienceParsing.form.usersWhoComment}
                  </Label>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <Button onClick={handleParse} className="flex-1" data-testid="button-parse-audience">
            <Search className="w-4 h-4 mr-2" />
            {t.audienceParsing.form.parseButton}
          </Button>
          <Button onClick={handleExport} variant="outline" data-testid="button-export-audience">
            <Download className="w-4 h-4 mr-2" />
            {t.audienceParsing.form.exportButton}
          </Button>
        </div>
      </div>
    </Card>
  );
}
