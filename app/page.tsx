
"use client";

import { useState } from "react";
import { Upload, FileText, FolderOpen, Users, ShieldCheck, Sparkles } from "lucide-react";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);

  return (
    <main className="min-h-screen bg-[#fff7fb] text-[#29212a]">
      <header className="border-b border-pink-100 bg-white px-6 py-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-pink-600">Organiza Doc</h1>
            <p className="text-sm text-gray-500">Organização inteligente de documentos</p>
          </div>
          <div className="hidden items-center gap-2 rounded-full bg-pink-50 px-4 py-2 text-sm text-pink-700 sm:flex">
            <ShieldCheck size={17} /> Processamento local
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="mb-10">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-pink-100 px-3 py-1 text-sm font-medium text-pink-700">
            <Sparkles size={15} /> Seu escritório mais organizado
          </span>
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Seus documentos, <span className="text-pink-600">em ordem.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-gray-600">
            Envie um PDF com documentos de várias pessoas. O Organiza Doc
            identificará as páginas e ajudará a separar tudo por pessoa,
            categoria e documento.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {[
            { icon: Users, title: "Por pessoa", text: "Identificação dos nomes encontrados nos documentos." },
            { icon: FolderOpen, title: "Por categoria", text: "Separação em pastas como admissão, atestados e pagamentos." },
            { icon: FileText, title: "PDFs individuais", text: "Agrupamento das páginas que pertencem ao mesmo documento." }
          ].map((item) => (
            <div key={item.title} className="rounded-2xl border border-pink-100 bg-white p-5 shadow-sm">
              <item.icon className="mb-4 text-pink-600" size={25} />
              <h3 className="font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-gray-500">{item.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-3xl border-2 border-dashed border-pink-300 bg-white p-8 text-center shadow-sm sm:p-14">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-pink-100 text-pink-600">
            <Upload size={30} />
          </div>
          <h3 className="text-xl font-bold">Envie seu PDF</h3>
          <p className="mt-2 text-sm text-gray-500">
            Selecione um arquivo PDF com várias páginas e pessoas.
          </p>

          <label className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-pink-600 px-6 py-3 font-semibold text-white transition hover:bg-pink-700">
            <Upload size={18} /> Selecionar PDF
            <input
              type="file"
              accept="application/pdf,.pdf"
              className="hidden"
              onChange={(event) => setFile(event.target.files?.[0] ?? null)}
            />
          </label>

          {file && (
            <div className="mx-auto mt-5 max-w-md rounded-xl bg-pink-50 p-4 text-left">
              <p className="font-medium text-pink-800">{file.name}</p>
              <p className="mt-1 text-xs text-gray-500">
                {(file.size / 1024 / 1024).toFixed(2)} MB
              </p>
              <p className="mt-2 text-sm text-amber-700">
                Arquivo selecionado. O processamento será habilitado na próxima etapa.
              </p>
            </div>
          )}
        </div>

        <p className="mt-6 text-center text-xs text-gray-400">
          Utilize documentos fictícios durante os testes. A organização automática
          poderá exigir revisão manual em páginas com identificação incerta.
        </p>
      </section>
    </main>
  );
}
