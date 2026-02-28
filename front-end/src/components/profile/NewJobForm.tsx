"use client";

import { useState } from "react";

interface Props {
  onBack: () => void;
  onSubmit?: (vaga: any) => void;
}

export default function NewJobForm({ onBack, onSubmit }: Props) {
  const [form, setForm] = useState({
    titulo: "",
    local: "",
    tipo: "",
    nivel: "",
    salario: "",
    descricao: "",
    responsabilidades: "",
    requisitos: "",
    diferenciais: "",
    tags: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit() {
    const vaga = {
      id: Date.now().toString(),
      titulo: form.titulo,
      empresa: "Minha Empresa", // depois vem do usuário logado
      local: form.local,
      tipo: form.tipo,
      nivel: form.nivel,
      salario: form.salario || "A combinar",
      descricao: form.descricao,
      responsabilidades: form.responsabilidades
        .split("\n")
        .filter(Boolean),
      requisitos: form.requisitos.split("\n").filter(Boolean),
      diferenciais: form.diferenciais.split("\n").filter(Boolean),
      tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
    };

    console.log("Vaga criada:", vaga);
    onSubmit?.(vaga);
  }

  return (
    <section className="bg-secondary border border-border rounded-xl p-6 space-y-4">
      <button onClick={onBack} className="text-sm text-primary hover:underline">
        ← Voltar
      </button>

      <h2 className="text-xl font-semibold text-primary">
        Criar nova vaga
      </h2>

      <div className="grid md:grid-cols-2 gap-4">
        <input
          name="titulo"
          placeholder="Título da vaga"
          value={form.titulo}
          onChange={handleChange}
          className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-border focus:outline-none focus:border-primary"
        />
        <input
          name="local"
          placeholder="Local (ex: Remoto, SP)"
          value={form.local}
          onChange={handleChange}
          className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-border focus:outline-none focus:border-primary"
        />
        <input
          name="tipo"
          placeholder="Tipo (CLT, PJ, Estágio...)"
          value={form.tipo}
          onChange={handleChange}
          className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-border focus:outline-none focus:border-primary"
        />
        <input
          name="nivel"
          placeholder="Nível (Júnior, Pleno, Sênior)"
          value={form.nivel}
          onChange={handleChange}
          className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-border focus:outline-none focus:border-primary"
        />
        <input
          name="salario"
          placeholder="Salário (opcional)"
          value={form.salario}
          onChange={handleChange}
          className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-border focus:outline-none focus:border-primary md:col-span-2"
        />
      </div>

      <textarea
        name="descricao"
        placeholder="Descrição da vaga"
        value={form.descricao}
        onChange={handleChange}
        className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-border focus:outline-none focus:border-primary min-h-[100px]"
      />

      <textarea
        name="responsabilidades"
        placeholder="Responsabilidades (uma por linha)"
        value={form.responsabilidades}
        onChange={handleChange}
        className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-border focus:outline-none focus:border-primary min-h-[100px]"
      />

      <textarea
        name="requisitos"
        placeholder="Requisitos (uma por linha)"
        value={form.requisitos}
        onChange={handleChange}
        className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-border focus:outline-none focus:border-primary min-h-[100px]"
      />

      <textarea
        name="diferenciais"
        placeholder="Diferenciais (uma por linha)"
        value={form.diferenciais}
        onChange={handleChange}
        className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-border focus:outline-none focus:border-primary min-h-[80px]"
      />

      <input
        name="tags"
        placeholder="Tags separadas por vírgula (ex: React, Next.js, Júnior)"
        value={form.tags}
        onChange={handleChange}
        className="w-full px-4 py-2 rounded-lg bg-gray-900 border border-border focus:outline-none focus:border-primary"
      />

      <button
        onClick={handleSubmit}
        className="w-full bg-primary text-black px-6 py-3 rounded-lg font-semibold hover:bg-primary-hover transition"
      >
        Publicar vaga
      </button>
    </section>
  );
}
