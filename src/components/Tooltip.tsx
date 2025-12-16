import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip"
import type { TooltipMoh } from "@/hooks/type"

export default function TooltipMoh({ Icon, text }: TooltipMoh) {
    return (
        <Tooltip>
            <TooltipTrigger>
                <Icon className="bg-char-m/30 size-8 p-1.5 border border-char-m/50 rounded-full" size={36}/>
            </TooltipTrigger>
            <TooltipContent>
                <p>{text}</p>
            </TooltipContent>
        </Tooltip>
    )
}
