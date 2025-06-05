import { Button } from "./ui/button";
import { Copy } from "lucide-react";

export default function PasswordDisplay() {
    return (
        <div className="flex items-center gap-2">
        <input
          type="text"
          readOnly
          value={"P4$$w0rD!"} 
          className="flex-1 px-4 py-2 rounded-lg border bg-muted text-sm text-foreground"
        />
        <Button variant="outline" size="icon">
          <Copy className="h-4 w-4" />
        </Button>
      </div>
    )
}