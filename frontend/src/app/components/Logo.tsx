import svgPaths from "../imports/svg-v8z7ltap97";

export function Logo({ className = 'w-10 h-5' }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 64 32">
        <path d={svgPaths.p112eb080} fill="#2e4556" id="Vector" />
      </svg>
    </div>
  );
}