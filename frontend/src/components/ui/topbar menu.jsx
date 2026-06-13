import Link from "next/link";
import { Button } from "./button";

export function TopbarMenu() {
  return (
    <header className="flex items-center h-20 gap-9 w-260 m-auto">
      <h1 className="text-5xl font-extrabold">red</h1>

      <nav className="flex justify-between items-center w-full">
        <div className="flex gap-6 text-sm">
          <Link href="/plans">Planos</Link>
          <Link href="/resources">Recursos</Link>
        </div>

        <div className="flex gap-7">
          <Button asChild>
            <Link href="/login">Entrar</Link>
          </Button>

          <Button asChild>
            <Link href="/signup">Cadastre-se</Link>
          </Button>
        </div>
      </nav>
    </header>
  );
}