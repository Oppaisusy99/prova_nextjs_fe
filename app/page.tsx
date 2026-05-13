import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-white">
      <Image 
      src={"/adMirabilia-Servizi-Events-1024x533.jpg"}
      alt="Servizi Events"
      width={1024}
      height={533} ></Image>
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-white sm:items-start">
      </main>
    </div>
  );
}
