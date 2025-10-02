import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Search, Download } from "lucide-react";
import { useTranslate } from "@/i18n";

export default function ChannelParsingForm() {
  const { t } = useTranslate();
  const [city, setCity] = useState("");
  const [category, setCategory] = useState("");
  const [memberCount, setMemberCount] = useState([1000]);

  const handleParse = () => {
    console.log("Parsing channels with filters:", { city, category, memberCount: memberCount[0] });
  };

  const handleExport = () => {
    console.log("Exporting parsed channels");
  };

  return (
    <Card className="p-6">
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold mb-4" data-testid="text-form-title">{t.channelParsing.filters}</h3>
          
          <div className="grid gap-4 md:grid-cols-2">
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
              <Label htmlFor="category" data-testid="text-label-category">{t.channelParsing.category}</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger id="category" data-testid="select-category">
                  <SelectValue placeholder={t.channelParsing.selectCategory} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="business" data-testid="option-business">{t.categories.business}</SelectItem>
                  <SelectItem value="technology" data-testid="option-technology">{t.categories.tech}</SelectItem>
                  <SelectItem value="education" data-testid="option-education">{t.categories.education}</SelectItem>
                  <SelectItem value="entertainment" data-testid="option-entertainment">{t.categories.entertainment}</SelectItem>
                  <SelectItem value="news" data-testid="option-news">{t.categories.news}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2 mt-4">
            <Label data-testid="text-label-members">{t.channelParsing.minMembers} {memberCount[0].toLocaleString()}</Label>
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

        <div className="flex gap-3">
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
