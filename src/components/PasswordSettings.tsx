"use client";

import { useState, useEffect } from "react";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";

interface PasswordSettingsProps {
  length: number;
  onLengthChange: (value: number) => void;
  onOptionsChange: (options: {
    includeUppercase: boolean;
    includeNumbers: boolean;
    includeSymbols: boolean;
  }) => void;
}

export default function PasswordSettings({
  length,
  onLengthChange,
  onOptionsChange,
}: PasswordSettingsProps) {
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);

  useEffect(() => {
    onOptionsChange({ includeUppercase, includeNumbers, includeSymbols });
  }, [includeUppercase, includeNumbers, includeSymbols, onOptionsChange]);

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label className="text-sm font-medium">Longitud: {length}</Label>
        <Slider
          min={4}
          max={32}
          step={1}
          value={[length]}
          onValueChange={(val) => onLengthChange(val[0])}
        />
      </div>

      <div className="flex items-center justify-between">
        <Label className="text-sm pr-10">Incluir mayúsculas</Label>
        <Switch
          checked={includeUppercase}
          onCheckedChange={setIncludeUppercase}
          className="cursor-pointer"
        />
      </div>

      <div className="flex items-center justify-between">
        <Label className="text-sm pr-10">Incluir números</Label>
        <Switch
          checked={includeNumbers}
          onCheckedChange={setIncludeNumbers}
          className="cursor-pointer"
        />
      </div>

      <div className="flex items-center justify-between">
        <Label className="text-sm pr-10">Incluir símbolos</Label>
        <Switch
          checked={includeSymbols}
          onCheckedChange={setIncludeSymbols}
          className="cursor-pointer"
        />
      </div>
    </div>
  );
}
