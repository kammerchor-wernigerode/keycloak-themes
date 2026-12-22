import { cn } from "cn";
import logoBlue from "@/assets/logo-blue.png";
import logoWhite from "@/assets/logo-white.png";

export function Logo({ alt, className }: { alt: string; className?: string }) {
    return (
        <picture>
            <source
                srcSet={logoWhite}
                media="(prefers-color-scheme: dark) and (forced-colors: none)"
            />
            <img
                className={cn(
                    "block h-auto forced-colors:bg-white forced-colors:p-1 forced-colors:[forced-color-adjust:none]",
                    className
                )}
                src={logoBlue}
                alt={alt}
                width={910}
                height={300}
            />
        </picture>
    );
}
