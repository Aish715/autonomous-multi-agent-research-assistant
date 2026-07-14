import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import SearchBox from "@/components/research/SearchBox";

export default function Home() {
  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar />

      <main className="flex-1">
        <Header />

        <div className="p-8">
          <SearchBox />
        </div>
      </main>
    </div>
  );
}