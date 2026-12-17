import Image from "next/image";

export default function Home() {
  return (
    <main id="main" className="blank-home">
      <Image
        className="home-logo"
        src={`${process.env.PAGES_BASE_PATH || ""}/logos/tauri.svg`}
        alt="Tauri"
        width="432"
        height="137"
      />
    </main>
  );
}
