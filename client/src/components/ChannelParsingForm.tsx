import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Search, Download } from "lucide-react";
import { useTranslate } from "@/i18n";

export default function ChannelParsingForm() {
  const { t } = useTranslate();
  const [keywords, setKeywords] = useState("");
  const [city, setCity] = useState("");
  const [memberCount, setMemberCount] = useState([1000]);

  const handleParse = () => {
    console.log("Parsing channels with filters:", { keywords, city, memberCount: memberCount[0] });
  };

  const handleExport = () => {
    console.log("Exporting parsed channels");
  };

  return (
    <Card className="p-4">
      <div className="space-y-4">
        <div>
          <h3 className="text-base font-semibold mb-3" data-testid="text-form-title">{t.channelParsing.filters}</h3>
          
          <div className="space-y-3">
            <div className="space-y-2">
              <Label htmlFor="keywords" data-testid="text-label-keywords">{t.channelParsing.keywords}</Label>
              <Input
                id="keywords"
                placeholder={t.channelParsing.keywordsPlaceholder}
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                data-testid="input-keywords"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="city" data-testid="text-label-city">{t.channelParsing.city}</Label>
              <Input
                id="city"
                placeholder={t.channelParsing.selectCity}
                value={city}
                onChange={(e) => setCity(e.target.value)}
                data-testid="input-city"
              />
            </div>

            <div className="space-y-2">
              <Label data-testid="text-label-members">{t.channelParsing.minMembers}: {memberCount[0].toLocaleString()}</Label>
              <Slider
                value={memberCount}
                onValueChange={setMemberCount}
                min={100}
                max={100000}
                step={100}
                className="mt-2"
                data-testid="slider-members"
              />
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <Button onClick={handleParse} className="flex-1" data-testid="button-parse">
            <Search className="w-4 h-4 mr-2" />
            {t.channelParsing.parseButton}
          </Button>
          <Button onClick={handleExport} variant="outline" data-testid="button-export">
            <Download className="w-4 h-4 mr-2" />
            {t.channelParsing.exportButton}
          </Button>
        </div>
      </div>
    </Card>
  );
}
