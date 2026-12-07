export function ServiceDiagram() {
  return (
    <div className="service-diagram" aria-hidden="true">
      <div className="diagram-network">
        <div className="diagram-branches">
          <span className="diagram-branch"><span /></span>
          <span className="diagram-branch"><span /></span>
          <span className="diagram-branch"><span /></span>
        </div>
        <div className="diagram-core">
          <img src="/brand/cybertusk-symbol.svg" alt="" width="100" height="100" />
        </div>
        <span className="diagram-output"><span /></span>
      </div>
    </div>
  );
}
