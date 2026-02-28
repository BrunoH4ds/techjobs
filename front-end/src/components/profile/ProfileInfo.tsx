"use client";

import { useState } from "react";

type Role = "user" | "corp";

interface Props {
  user: any;
}

export default function ProfileInfo({ user }: Props) {
  const [edit, setEdit] = useState(false);

  return (
    <section className="bg-secondary border border-border rounded-xl p-6 space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-primary">
          {user.role === "user" ? "Meu Perfil" : "Perfil da Empresa"}
        </h2>

        <button
          onClick={() => setEdit(!edit)}
          className="text-sm px-4 py-2 rounded-lg border border-border hover:bg-accent hover:text-black transition"
        >
          {edit ? "Cancelar" : "Editar"}
        </button>
      </div>

      {!edit ? (
        <div className="grid md:grid-cols-2 gap-2 text-gray-300">
          <p><b>Email:</b> {user.email}</p>

          {user.role === "user" ? (
            <>
              <p><b>Nome:</b> {user.name}</p>
              <p><b>Área:</b> {user.area}</p>
              <p><b>Experiência:</b> {user.yearsExp} anos</p>
              <p className="md:col-span-2"><b>LinkedIn:</b> {user.linkedin}</p>
              <p className="md:col-span-2"><b>Sobre:</b> {user.bio}</p>
            </>
          ) : (
            <>
              <p><b>Empresa:</b> {user.companyName}</p>
              <p><b>CNPJ:</b> {user.cnpj}</p>
              <p><b>Local:</b> {user.location}</p>
              <p><b>Ramo:</b> {user.branch}</p>
              <p className="md:col-span-2"><b>Sobre:</b> {user.bio}</p>
            </>
          )}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          
          <input defaultValue={user.email} className="px-4 py-2 rounded-lg bg-gray-900 border border-border" />

          {user.role === "user" ? (
            <>
              <input defaultValue={user.name} className="px-4 py-2 rounded-lg bg-gray-900 border border-border" />
              <input defaultValue={user.area} className="px-4 py-2 rounded-lg bg-gray-900 border border-border" />
              <input type="number" defaultValue={user.yearsExp} className="px-4 py-2 rounded-lg bg-gray-900 border border-border" />
              <input defaultValue={user.linkedin} className="md:col-span-2 px-4 py-2 rounded-lg bg-gray-900 border border-border" />
            </>
          ) : (
            <>
              <input defaultValue={user.companyName} className="px-4 py-2 rounded-lg bg-gray-900 border border-border" />
              <input defaultValue={user.cnpj} className="px-4 py-2 rounded-lg bg-gray-900 border border-border" />
              <input defaultValue={user.location} className="px-4 py-2 rounded-lg bg-gray-900 border border-border" />
              <input defaultValue={user.branch} className="px-4 py-2 rounded-lg bg-gray-900 border border-border" />
            </>
          )}

          <textarea
            defaultValue={user.bio}
            rows={3}
            className="md:col-span-2 px-4 py-2 rounded-lg bg-gray-900 border border-border"
          />

          <button className="md:col-span-2 bg-primary text-black px-6 py-3 rounded-lg font-semibold hover:bg-primary-hover transition">
            Salvar alterações
          </button>
        </div>
      )}
    </section>
  );
}
