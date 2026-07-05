import Mark from "./Mark";

export default function Nav() {
  return (
    <nav className="nav">
      <a className="brand" href="#top">
        <Mark size={24} />
        Synapse
      </a>
      <a className="mini" href="#inversion">
        Founder Access
      </a>
    </nav>
  );
}
