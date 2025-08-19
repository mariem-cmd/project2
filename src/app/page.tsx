"use client";

import { SignInButton, SignOutButton, useUser } from "@clerk/nextjs";

export default function Home() {
  const { isSignedIn, user } = useUser();

  return (
    <main style={{ padding: 20 }}>
      <h1>Bienvenue sur mon app Next.js avec Clerk</h1>
      {isSignedIn ? (
        <>
          <p>Bonjour, {user?.firstName} !</p>
          <SignOutButton>
            <button>Déconnexion</button>
          </SignOutButton>
        </>
      ) : (
        <SignInButton>
          <button>Connexion</button>
        </SignInButton>
      )}
    </main>
  );
}
