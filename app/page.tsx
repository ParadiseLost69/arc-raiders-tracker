import ItemList from "./components/ItemList";

export default function Home() {
  return (
    <main className="min-h-screen p-8 bg-zinc-50 dark:bg-black">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-semibold mb-4">Arc Raiders - Items</h1>
        <ItemList />
      </div>
    </main>
  );
}
