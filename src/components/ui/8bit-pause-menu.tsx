import { Pause, Power, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/8bit-button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/8bit-card";

interface PauseMenuProps extends React.ComponentProps<"div"> {
  onResume?: () => void;
  onRestart?: () => void;
  onQuit?: () => void;
}

const menuItems = [
  {
    label: "RESUME",
    icon: Pause,
    actionKey: "resume" as const,
  },
  {
    label: "RESTART",
    icon: RotateCcw,
    actionKey: "restart" as const,
  },
  {
    label: "QUIT",
    icon: Power,
    actionKey: "quit" as const,
  },
];

export default function PauseMenu({
  className,
  onResume,
  onRestart,
  onQuit,
  ...props
}: PauseMenuProps) {
  const actions: Record<string, (() => void) | undefined> = {
    resume: onResume,
    restart: onRestart,
    quit: onQuit,
  };

  return (
    <Card className={cn(className)} {...props}>
      <CardHeader className="flex flex-col items-center justify-center gap-2">
        <CardTitle>Paused</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-8">
          {menuItems.map((item) => (
            <Button
              key={item.label}
              className="flex items-center gap-2"
              onClick={() => actions[item.actionKey]?.()}
            >
              <item.icon className="size-4" />
              <span>{item.label}</span>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
