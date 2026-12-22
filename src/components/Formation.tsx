import { cn } from "cn";

type Seat = { x: number; y: number; isOpen?: boolean };

const frontSeats: Seat[] = [
    { x: 209.0, y: 369.1 },
    { x: 248.1, y: 338.4 },
    { x: 295.1, y: 322.1 },
    { x: 344.9, y: 322.1 },
    { x: 391.9, y: 338.4, isOpen: true },
    { x: 431.0, y: 369.1 },
    { x: 146.4, y: 334.8 },
    { x: 181.4, y: 299.2 },
    { x: 223.4, y: 272.3 },
    { x: 270.4, y: 255.7 },
    { x: 320.0, y: 250.0 },
    { x: 369.6, y: 255.7 },
    { x: 416.6, y: 272.3 },
    { x: 458.6, y: 299.2 },
    { x: 493.6, y: 334.8 }
];

const backSeats: Seat[] = [
    { x: 99.8, y: 281.2 },
    { x: 135.5, y: 246.3 },
    { x: 176.6, y: 217.9 },
    { x: 222.0, y: 197.1 },
    { x: 270.2, y: 184.3 },
    { x: 320.0, y: 180.0 },
    { x: 369.8, y: 184.3 },
    { x: 418.0, y: 197.1 },
    { x: 463.4, y: 217.9 },
    { x: 504.5, y: 246.3 },
    { x: 540.2, y: 281.2 },
    { x: 37.4, y: 247.0 },
    { x: 71.0, y: 210.0 },
    { x: 109.4, y: 178.1 },
    { x: 151.8, y: 151.7 },
    { x: 197.5, y: 131.5 },
    { x: 245.5, y: 117.8 },
    { x: 295.0, y: 110.9 },
    { x: 345.0, y: 110.9 },
    { x: 394.5, y: 117.8 },
    { x: 442.5, y: 131.5 },
    { x: 488.2, y: 151.7 },
    { x: 530.6, y: 178.1 },
    { x: 569.0, y: 210.0 },
    { x: 602.6, y: 247.0 }
];

const frontRisers = [
    "M194.3 388.1A150 150 0 0 1 445.7 388.1",
    "M122.1 374.0A220 220 0 0 1 517.9 374.0"
];

const backRisers = [
    "M58.7 344.2A290 290 0 0 1 581.3 344.2",
    "M-17.2 343.8A360 360 0 0 1 657.2 343.8"
];

const backRowClassName = "max-split:hidden";

function Riser({ path, className }: { path: string; className?: string }) {
    return (
        <path
            d={path}
            className={cn("fill-none stroke-riser stroke-2", className)}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
        />
    );
}

function SeatCircle({ seat }: { seat: Seat }) {
    if (seat.isOpen) {
        return (
            <circle
                cx={seat.x}
                cy={seat.y}
                r={13}
                className="fill-field stroke-open-ring"
                strokeWidth={2.5}
                vectorEffect="non-scaling-stroke"
            />
        );
    }
    return <circle cx={seat.x} cy={seat.y} r={13} className="fill-seat" />;
}

export function Formation({ className }: { className?: string }) {
    return (
        <svg
            className={className}
            viewBox="0 90 640 300"
            preserveAspectRatio="xMidYMax meet"
            aria-hidden="true"
            focusable="false"
        >
            {frontRisers.map(path => (
                <Riser key={path} path={path} />
            ))}
            {backRisers.map(path => (
                <Riser key={path} path={path} className={backRowClassName} />
            ))}
            {frontSeats.map(seat => (
                <SeatCircle key={`${seat.x},${seat.y}`} seat={seat} />
            ))}
            <g className={backRowClassName}>
                {backSeats.map(seat => (
                    <SeatCircle key={`${seat.x},${seat.y}`} seat={seat} />
                ))}
            </g>
        </svg>
    );
}
