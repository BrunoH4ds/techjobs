import AuthForm from "@/components/auth/AuthForm";
import Image from "next/image";
import Link from "next/link";

export default function Register() {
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
            src="/SingUp.png"
            alt="Illustration SingUp"
            width={520}
            height={520}
            draggable={false}
            className="opacity-90"
          />
        </div>

        {/* Card de cadastro */}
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
              Crie sua conta 🚀
            </h1>
            <p className="text-sm text-gray-400">
              Cadastre-se para encontrar vagas e impulsionar sua carreira em
              tecnologia.
            </p>
          </div>

          <div className="my-4 border-b border-border" />

          {/* Inputs para cadastro */}
          <AuthForm mode="register" />

          {/* Rodapé */}
          <div className="mt-6 text-center text-sm text-gray-400">
            Já tem uma conta?{" "}
            <Link href="/entrar" className="text-primary hover:underline cursor-pointer">
              Entrar
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
