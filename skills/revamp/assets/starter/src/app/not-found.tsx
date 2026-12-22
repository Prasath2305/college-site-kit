import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page-head">
      <div className="wrap">
        <h1>We can’t find that page</h1>
        <p>It may have moved. The home page links to everything on the site.</p>
        <Link className="button accent" href="/">
          Go to the home page
        </Link>
      </div>
    </div>
  );
}
