"use client";

import { useState } from "react";
import ProfileInfo from "@/components/profile/ProfileInfo";
import UserJobs from "@/components/profile/UserJobs";
import JobDetail from "@/components/profile/JobDetail";
import CompanyJobs from "@/components/profile/CompanyJobs";
import NewJobForm from "@/components/profile/NewJobForm";

type Role = "user" | "corp";
type View = "list" | "detalhe" | "nova-vaga";

export default function ProfilePage() {
  const user = {
    id: 1,
    name: "João Silva",
    email: "joao@email.com",
    linkedin: "https://linkedin.com/in/joao",
    bio: "Desenvolvedor front-end apaixonado por UI.",
    yearsExp: 3,
    area: "Front-end",
    role: "corp" as Role,

    companyName: "TechCorp",
    cnpj: "00.000.000/0001-00",
    location: "São Paulo - SP",
    branch: "Tecnologia",
  };

  const [view, setView] = useState<View>("list");

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-6xl mx-auto space-y-10">

        <ProfileInfo user={user} />

        {user.role === "user" && view === "list" && (
          <UserJobs onSelect={() => setView("detalhe")} />
        )}

        {user.role === "user" && view === "detalhe" && (
          <JobDetail onBack={() => setView("list")} />
        )}

        {user.role === "corp" && view === "list" && (
          <CompanyJobs onNew={() => setView("nova-vaga")} />
        )}

        {user.role === "corp" && view === "nova-vaga" && (
          <NewJobForm onBack={() => setView("list")} />
        )}

      </div>
    </div>
  );
}
