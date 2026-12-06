import type { Metadata } from "next";

export const metadata: Metadata = { title: "Backlog" };

export default function BacklogPage() {
  return (
    <section className="panel">
      <h1>Backlog</h1>
      <p className="notice">
        <strong>Em preparação.</strong> O acesso à lista privada e a organização dos jogos estarão disponíveis após a integração com a conta.
      </p>
      <p>Status previstos</p>
      <ul className="status-list">
        <li>Quero Jogar</li>
        <li>Jogando</li>
        <li>Zerado</li>
      </ul>
    </section>
  );
}
