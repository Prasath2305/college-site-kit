import Image from "next/image";

export function PageHead({ title, line, photo, focus, alt }: { title: string; line: string; photo: string; focus?: string; alt: string }) {
  return (
    <div className="page-head">
      <Image src={photo} alt={alt} fill sizes="100vw" quality={88} preload style={{ objectPosition: focus }} />
      <div className="wrap">
        <h1>{title}</h1>
        <p>{line}</p>
      </div>
    </div>
  );
}
