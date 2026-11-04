const nomes = ["Laís", "Rodrigo", "Ozzy", "Lola", "Belinha"];

export default function Home() {
  return (
    <ul>
      {nomes.map((nome) => (
        <li key={nome}>{nome}</li>
      ))}
    </ul>
  );
}
