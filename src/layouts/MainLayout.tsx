import { Outlet } from "react-router-dom";
import { Header } from "../components/Header";

export const MainLayout = () => {
  return (
    <main className="h-screen w-full overflow-hidden bg-base-100">
      <Header />
      <section className="w-full lg:px-4 h-[calc(100vh-3.5rem)] overflow-hidden no-scrollbar">
        <Outlet />
      </section>
    </main>
  );
};
