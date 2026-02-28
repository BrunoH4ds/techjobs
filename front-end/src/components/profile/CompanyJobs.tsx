"use client";

import Link from "next/link";
import { useState } from "react";

interface Candidate {
  id: number;
  name: string;
  email: string;
  area: string;
  yearsExp: number;
  linkedin?: string;
}

interface Job {
  id: number;
  title: string;
  level: string;
  applicants: Candidate[];
}

interface Props {
  onNew: () => void;
}

const mockJobs: Job[] = [
  {
    id: 1,
    title: "Front-end Júnior",
    level: "Júnior",
    applicants: [
      {
        id: 1,
        name: "João Silva",
        email: "joao@email.com",
        area: "Front-end",
        yearsExp: 2,
        linkedin: "https://linkedin.com/in/joao",
      },
      {
        id: 2,
        name: "Maria Souza",
        email: "maria@email.com",
        area: "Front-end",
        yearsExp: 3,
      },
    ],
  },
  {
    id: 2,
    title: "Back-end Pleno",
    level: "Pleno",
    applicants: [
      {
        id: 3,
        name: "Carlos Lima",
        email: "carlos@email.com",
        area: "Back-end",
        yearsExp: 5,
      },
    ],
  },
];

export default function CompanyJobs({ onNew }: Props) {
  const [jobs] = useState<Job[]>(mockJobs);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  return (
    <section className="space-y-6">
      {/* ===== LISTA DE VAGAS ===== */}
      {!selectedJob && (
        <>
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-primary">
              Vagas criadas
            </h2>

            <button
              onClick={onNew}
              className="bg-primary text-black px-4 py-2 rounded-lg font-semibold hover:bg-primary-hover transition"
            >
              + Nova vaga
            </button>
          </div>

          {jobs.length > 0 ? (
            jobs.map((job) => (
              <div
                key={job.id}
                onClick={() => setSelectedJob(job)}
                className="
                  cursor-pointer
                  bg-secondary
                  border border-border
                  rounded-lg
                  p-4
                  flex justify-between items-center
                  hover:border-primary
                  transition
                "
              >
                <div>
                  <p className="font-semibold">{job.title}</p>
                  <p className="text-sm text-gray-400">{job.level}</p>
                </div>

                <span className="text-sm text-primary">
                  {job.applicants.length} candidatos →
                </span>
              </div>
            ))
          ) : (
            <p className="text-gray-400">Você ainda não criou nenhuma vaga.</p>
          )}
        </>
      )}

      {/* ===== DETALHE DA VAGA / CANDIDATOS ===== */}
      {selectedJob && (
        <div className="bg-secondary border border-border rounded-xl p-6 space-y-4">
          <button
            onClick={() => setSelectedJob(null)}
            className="text-sm text-primary hover:underline"
          >
            ← Voltar para vagas
          </button>

          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold text-primary">
              {selectedJob.title}
            </h3>

            {/* 👉 BOTÃO VER VAGA */}
            <Link
              href={`/vagas/${selectedJob.id}`}
              className="
          text-sm
          bg-primary
          text-black
          px-4
          py-2
          rounded-lg
          font-semibold
          hover:bg-primary-hover
          transition
        "
            >
              Ver vaga
            </Link>
          </div>

          <p className="text-sm text-gray-400">
            {selectedJob.level} • {selectedJob.applicants.length} candidatos
          </p>

          <div className="space-y-3 mt-4">
            {selectedJob.applicants.length > 0 ? (
              selectedJob.applicants.map((c) => (
                <div
                  key={c.id}
                  className="
                    border border-border
                    rounded-lg
                    p-4
                    flex flex-col md:flex-row
                    md:justify-between
                    gap-2
                    hover:border-primary
                    transition
                  "
                >
                  <div>
                    <p className="font-semibold">{c.name}</p>
                    <p className="text-sm text-gray-400">
                      {c.area} • {c.yearsExp} anos exp.
                    </p>
                    <p className="text-sm">{c.email}</p>
                  </div>

                  {c.linkedin && (
                    <a
                      href={c.linkedin}
                      target="_blank"
                      className="text-sm text-primary hover:underline self-start"
                    >
                      LinkedIn →
                    </a>
                  )}
                </div>
              ))
            ) : (
              <p className="text-gray-400">
                Nenhum candidato para esta vaga ainda.
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
