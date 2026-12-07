import type { GetServerSideProps } from "next";
import Head from "next/head";
import { GameNotFound } from "../features/catalog/game-not-found";
import { SiteHeader } from "../features/navigation/site-header";

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  res.statusCode = 404;
  res.setHeader("Cache-Control", "no-store");
  return { props: {} };
};

export default function InvalidGamePage() {
  return (
    <div lang="pt-BR">
      <Head><title>Jogo não encontrado | GameDex</title></Head>
      <SiteHeader />
      <main className="container page"><GameNotFound /></main>
    </div>
  );
}
