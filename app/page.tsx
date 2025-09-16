import { auth } from "@/auth";
import Image from "next/image";

export default async function Home() {
  const session = await auth();
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <h1 className="text-4xl font-bold text-center"> Hello World </h1>
      { session ? (
        <div className="text-center space-y-4">
          <Image
            src={session.user?.image ?? ""}
            alt="User Avatar"
            width={100}
            height={100}
            className="rounded-full mx-auto"
          />
          <p className="text-lg"> Signed in as {session.user?.email} </p>
          <form action="/api/auth/signout" method="POST">
            <button type="submit" className="btn"> Sign out </button>
          </form>
        </div>
      ) : (
        <div className="text-center space-y-4">
          <p className="text-lg"> You are not signed in </p>
          <form action="/api/auth/signin" method="POST">
            <button name="callbackUrl" value="/" type="submit" className="btn"> Sign in </button>
          </form>
        </div>
      )}
      <footer className="text-center text-sm opacity-50">
        Made with ❤️ using <a className="underline" href="https://authjs.dev">Auth.js</a> and <a className="underline" href="https://nextjs.org">Next.js</a>
      </footer>
    </div>
  );
}
