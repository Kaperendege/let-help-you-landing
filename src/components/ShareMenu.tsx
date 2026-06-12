import * as React from "react";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Facebook, Instagram, Link, Share2 } from "lucide-react";

interface ShareMenuProps {
  title: string;
  url: string;
  className?: string;
}

// Custom SVGs for platforms not in standard Lucide
const XIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.06-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.27 1.76-.23.84-.13 1.78.32 2.53.4.74 1.09 1.25 1.91 1.41 1.16.23 2.43-.17 3.21-1.08.38-.45.58-1.01.63-1.59.03-3.03-.02-6.06-.01-9.09-.01-2.72-.01-5.43-.01-8.15z" />
  </svg>
);

export function ShareMenu({ title, url, className }: ShareMenuProps) {
  const shareText = `Check out this gear from KinetiQ-Fit: ${title}`;
  const encodedText = encodeURIComponent(shareText);
  const encodedUrl = encodeURIComponent(url);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(url);
    toast.success("Link copied to clipboard!");
  };

  const platforms = [
    {
      name: "WhatsApp",
      icon: <WhatsAppIcon />,
      url: `https://api.whatsapp.com/send?text=${encodedText}%20${encodedUrl}`,
    },
    {
      name: "Facebook",
      icon: <Facebook className="h-4 w-4" />,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    },
    {
      name: "X (Twitter)",
      icon: <XIcon />,
      url: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
    },
    {
      name: "Instagram",
      icon: <Instagram className="h-4 w-4" />,
      action: () => {
        handleCopyLink();
        toast.info("Instagram doesn't support direct links. Copy the link to share in your story/bio!");
      },
    },
    {
      name: "TikTok",
      icon: <TikTokIcon />,
      action: () => {
        handleCopyLink();
        toast.info("TikTok doesn't support direct links. Copy the link to share in your bio!");
      },
    },
  ];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="outline" 
          className={className || "rounded-none font-black uppercase tracking-widest h-12 px-8 border-2 hover:bg-zinc-950 hover:text-white transition-colors"}
        >
          Share <Share2 className="ml-2" size={16} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56 bg-white border-2 border-zinc-100 rounded-none shadow-xl p-2 z-[100]">
        {platforms.map((platform) => (
          <DropdownMenuItem
            key={platform.name}
            className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-zinc-50 focus:bg-zinc-100 transition-colors rounded-none"
            onClick={() => {
              if (platform.url) {
                window.open(platform.url, "_blank", "noopener,noreferrer");
              } else if (platform.action) {
                platform.action();
              }
            }}
          >
            <span className="text-zinc-900">{platform.icon}</span>
            <span className="font-bold uppercase tracking-widest text-[10px] text-zinc-900">
              {platform.name}
            </span>
          </DropdownMenuItem>
        ))}
        <div className="h-px bg-zinc-100 my-2" />
        <DropdownMenuItem
          className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-zinc-50 focus:bg-zinc-100 transition-colors rounded-none"
          onClick={handleCopyLink}
        >
          <Link className="h-4 w-4 text-zinc-900" />
          <span className="font-bold uppercase tracking-widest text-[10px] text-zinc-900">
            Copy Link
          </span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}