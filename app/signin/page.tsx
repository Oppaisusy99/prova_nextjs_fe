"use client";

import SignInForm from "../../components/signInForm";
import { useState } from "react";
import RegisterForm from "../../components/registerForm";

export default function SignIn() {

  const [isRegister, setIsRegister] = useState(true);
  console.log(isRegister);
  return (
    <div className="flex flex-col flex-1 h-screen overflow-hidden items-center justify-center bg-stone-50 font-sans dark:bg-white">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center py-32 px-16 bg-white dark:bg-white">
        {isRegister ? <RegisterForm /> : <SignInForm />}
        <p className="mt-4 text-sm">
          {isRegister ? (
            <>
              Hai già un account?{" "}
              <button
                onClick={() =>setIsRegister((prev) => !prev)}
                className="text-red-500 hover:underline"
              >
                Accedi
              </button>
            </>
          ) : (
            <>
              Non sei ancora registrato?{" "}
              <button
                onClick={() => setIsRegister((prev) => !prev)}
                className="text-red-500 hover:underline"
              >
                Registrati
              </button>
            </>
          )}
        </p>

      </main>
    </div>
  );
}