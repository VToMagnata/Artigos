export const dynamic = "force-static";

import Artigos from "@/lib/Artigos.json";
import Artigos2 from "@/lib/Artigos2.json";
import { Metadata } from "next";

export const generateMetadata = async ({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> => {
  const artigo = Artigos.find((item) => item.slug === params.slug);
  if (!artigo) return { title: "Artigo não encontrado", description: "" };
  return { title: artigo.titulo, description: artigo.conteudo };
};

export async function generateStaticParams() {
  return Artigos.map((item) => ({
    slug: item.slug,
  }));
}

const DetalhesArtigo = async ({ params }: { params: { slug: string } }) => {
  let detalhes = Artigos.find((item) => item.slug === params.slug);

  if (!detalhes) {
    detalhes = Artigos2.find((item) => item.slug === params.slug);
  }

  if (!detalhes) {
    return <h1>Artigo não encontrado</h1>;
  }

  return (
    <div
      style={{ height: "calc(100vh - 5em)" }}
      className="w-full flex justify-center items-center"
    >
      <main className="bg-[#1f1f1f] sm:w-[80%] lg:w-[50%] w-[90%] h-[90%] gap-8 flex flex-col text-center justify-center items-center rounded-xl">
        <h1 className="text-red-500 m-4 text-[2em]">{detalhes.titulo}</h1>
        <h2 className="italic text-gray-700">{detalhes.autor}</h2>
        <p>{detalhes.conteudo}</p>
      </main>
    </div>
  );
};

export default DetalhesArtigo;
