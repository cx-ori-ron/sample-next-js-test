import { ping } from "./actions";

export default function Home() {
  return (
    <form action={ping}>
      <button type="submit">Ping</button>
    </form>
  );
}