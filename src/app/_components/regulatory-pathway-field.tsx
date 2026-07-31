const DESKTOP_ROUTE =
  "M-40 760 C130 742 220 688 330 620 C448 548 486 442 620 410 C758 378 820 510 945 465 C1080 416 1094 286 1220 242 C1312 210 1384 158 1480 88";

const DESKTOP_SEGMENTS = [
  "M-40 760 C130 742 220 688 330 620 C448 548 486 442 620 410",
  "M620 410 C758 378 820 510 945 465",
  "M945 465 C1080 416 1094 286 1220 242",
  "M1220 242 C1312 210 1384 158 1480 88",
];

const MOBILE_ROUTE =
  "M378 884 C358 790 394 710 355 635 C318 558 376 492 348 420 C318 342 370 278 340 208 C316 151 358 92 326 -44";

const MOBILE_SEGMENTS = [
  "M378 884 C358 790 394 710 355 635",
  "M355 635 C318 558 376 492 348 420",
  "M348 420 C318 342 370 278 340 208",
  "M340 208 C316 151 358 92 326 -44",
];

const DESKTOP_STAGES = [
  { x: 620, y: 410, label: "Clinical", anchor: "start" as const },
  { x: 945, y: 465, label: "Submission", anchor: "start" as const },
  { x: 1220, y: 242, label: "Approval", anchor: "end" as const },
];

const MOBILE_STAGES = [
  { x: 355, y: 635 },
  { x: 348, y: 420 },
  { x: 340, y: 208 },
];

interface RegulatoryPathwayFieldProps {
  active: boolean;
}

function DesktopField() {
  return (
    <svg
      className="hidden h-full w-full sm:block"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      role="presentation"
    >
      <defs>
        <linearGradient id="desktop-pathway-flow" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#d8e3df" />
          <stop offset="0.38" stopColor="#ef4d48" />
          <stop offset="1" stopColor="#ff8b84" />
        </linearGradient>
      </defs>

      <g className="pathway-alternatives">
        <path d="M-60 690 C160 598 310 790 470 690 C610 602 655 524 810 570 C930 606 1008 690 1148 618" />
        <path d="M-30 820 C170 600 255 408 438 348 C592 298 674 192 810 148 C950 102 1080 146 1172 90" />
        <path d="M160 920 C214 760 180 574 348 472 C492 384 614 530 762 478 C920 422 958 252 1106 194 C1224 148 1328 196 1460 124" />
        <path d="M-50 526 C136 482 238 318 404 286 C580 252 702 350 824 310 C942 272 1032 164 1164 158 C1280 152 1360 238 1488 210" />
        <path d="M440 934 C518 786 590 712 718 668 C858 620 970 724 1110 648 C1238 578 1308 414 1482 386" />
      </g>

      <g className="pathway-branch-fragments">
        <path d="M330 620 C430 682 548 724 688 696" />
        <path d="M620 410 C682 328 750 262 862 238" />
        <path d="M945 465 C1010 524 1098 546 1188 516" />
      </g>

      <g className="pathway-volume" stroke="url(#desktop-pathway-flow)">
        <path className="pathway-volume-outer" d={DESKTOP_ROUTE} />
        <path className="pathway-volume-inner" d={DESKTOP_ROUTE} />
      </g>
      <path className="pathway-primary-veil" d={DESKTOP_ROUTE} />
      <path className="pathway-primary-line" d={DESKTOP_ROUTE} />
      <g className="pathway-flow" stroke="url(#desktop-pathway-flow)">
        {DESKTOP_SEGMENTS.map((segment, index) => (
          <path
            className={`pathway-flow-segment pathway-flow-segment-${index + 1}`}
            d={segment}
            key={segment}
            pathLength="1"
          />
        ))}
      </g>

      <g className="pathway-stages">
        {DESKTOP_STAGES.map((stage, index) => (
          <g className={`pathway-stage pathway-stage-${index + 1}`} key={stage.label}>
            <circle className="pathway-stage-signal" cx={stage.x} cy={stage.y} r="20" />
            <circle cx={stage.x} cy={stage.y} r="4.5" />
            <line
              x1={stage.x}
              y1={stage.y - 14}
              x2={stage.x}
              y2={stage.y - 38}
            />
            <text
              x={stage.x + (stage.anchor === "end" ? -12 : 12)}
              y={stage.y - 47}
              textAnchor={stage.anchor}
            >
              {stage.label}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}

function MobileField() {
  return (
    <svg
      className="h-full w-full sm:hidden"
      viewBox="0 0 390 844"
      preserveAspectRatio="xMidYMid slice"
      role="presentation"
    >
      <defs>
        <linearGradient id="mobile-pathway-flow" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#d8e3df" />
          <stop offset="0.38" stopColor="#ef4d48" />
          <stop offset="1" stopColor="#ff8b84" />
        </linearGradient>
      </defs>

      <g className="pathway-alternatives">
        <path d="M32 884 C112 740 42 618 134 522 C222 430 156 292 236 190 C292 118 266 42 318 -34" />
        <path d="M124 884 C188 756 156 656 238 584 C302 528 252 418 332 348 C380 306 350 234 408 174" />
        <path d="M-28 736 C78 676 138 714 210 652 C288 584 214 482 286 414 C344 360 304 278 370 228" />
      </g>

      <g className="pathway-branch-fragments">
        <path d="M325 635 C256 618 214 578 180 520" />
        <path d="M300 420 C240 392 214 340 198 286" />
      </g>

      <g className="pathway-volume" stroke="url(#mobile-pathway-flow)">
        <path className="pathway-volume-outer" d={MOBILE_ROUTE} />
        <path className="pathway-volume-inner" d={MOBILE_ROUTE} />
      </g>
      <path className="pathway-primary-veil" d={MOBILE_ROUTE} />
      <path className="pathway-primary-line" d={MOBILE_ROUTE} />
      <g className="pathway-flow" stroke="url(#mobile-pathway-flow)">
        {MOBILE_SEGMENTS.map((segment, index) => (
          <path
            className={`pathway-flow-segment pathway-flow-segment-${index + 1}`}
            d={segment}
            key={segment}
            pathLength="1"
          />
        ))}
      </g>

      <g className="pathway-stages pathway-stages-mobile">
        {MOBILE_STAGES.map((stage, index) => (
          <g
            className={`pathway-stage pathway-stage-${index + 1}`}
            key={`${stage.x}-${stage.y}`}
          >
            <circle className="pathway-stage-signal" cx={stage.x} cy={stage.y} r="17" />
            <circle cx={stage.x} cy={stage.y} r="4" />
          </g>
        ))}
      </g>
    </svg>
  );
}

export default function RegulatoryPathwayField({
  active,
}: RegulatoryPathwayFieldProps) {
  return (
    <div
      className={`pathway-field pointer-events-none absolute inset-0 ${
        active ? "is-active" : ""
      }`}
      aria-hidden="true"
    >
      <span className="pathway-atmosphere pathway-atmosphere-clinical" />
      <span className="pathway-atmosphere pathway-atmosphere-submission" />
      <span className="pathway-atmosphere pathway-atmosphere-approval" />
      <span className="pathway-resolution" />
      <DesktopField />
      <MobileField />
    </div>
  );
}
