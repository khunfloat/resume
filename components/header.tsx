import { ChevronDown, Ellipsis, Share, UserRoundPlus } from "lucide-react";
export function Header() {
  return (
    <div className="sticky top-0 z-50">
      <div className="flex items-center justify-between px-5 h-14">
        {/* Left */}
        <div className="flex items-center gap-1 text-lg">
          FloatGPT
          <span className="text-muted-foreground">5.2</span>
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </div>

        {/* Right */}
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-1">
            <Share className="h-4 w-4" />
            <span className="text-sm">Share</span>
          </div>

          <div className="flex items-center gap-1">
            <UserRoundPlus className="h-4 w-4" />
            <span className="text-sm">Add People</span>
          </div>

          <Ellipsis className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}
