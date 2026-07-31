export function UnitIllustration({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`unit-scene ${compact ? "unit-scene-compact" : ""}`} aria-label="Illustration of clean portable toilet units">
      <div className="scene-sun" />
      <div className="scene-cloud cloud-one" />
      <div className="scene-cloud cloud-two" />
      <div className="unit unit-back">
        <div className="unit-roof" /><div className="unit-door"><span /></div><div className="unit-base" />
      </div>
      <div className="unit unit-front">
        <div className="unit-roof" /><div className="unit-sign">FRESH</div><div className="unit-door"><span /></div><div className="unit-base" />
      </div>
      <div className="scene-ground" />
      <div className="scene-tag">DELIVERY READY</div>
    </div>
  );
}

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
