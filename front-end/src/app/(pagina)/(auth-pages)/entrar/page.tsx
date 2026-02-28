import AuthForm from "@/components/auth/AuthForm";
import Image from "next/image";
import Link from "next/link";

export default function Login() {
  return (
    <section className="flex flex-1 items-center justify-center px-6 py-16">
      <div
        className="
          w-full max-w-5xl
          grid md:grid-cols-2
          gap-10
          items-center
        "
      >
        {/* Lado esquerdo - Logo / Ilustração */}
        <div className="hidden md:flex justify-center">
          <Image
            src="/Login.png"
            alt="Illustration Login"
            width={520}
            height={520}
            draggable={false}
            className="opacity-95"
          />
        </div>

        {/* Card de login */}
        <div
          className="
            w-full
            max-w-md
            mx-auto
            bg-secondary
            border border-border
            rounded-2xl
            p-8
            shadow-lg
          "
        >
          <div className="text-center space-y-2 mb-6">
            <h1 className="text-3xl font-bold text-primary">
              Bem-vindo de volta 👋
            </h1>
            <p className="text-sm text-gray-400">
              Entre com sua conta para continuar explorando vagas em tecnologia.
            </p>
          </div>

          <div className="my-4 border-b border-border" />

          {/* Inputs para login */}
          <AuthForm mode="login" />
          <p className="mt-6 text-center text-sm text-gray-400">Não tem uma conta? {" "}<Link href={"/cadastrar"} className="text-primary hover:underline cursor-pointer">Cadastre-se</Link></p>
        </div>
      </div>
    </section>
  );
}
