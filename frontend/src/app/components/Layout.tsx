import { Navbar } from "./Navbar";
import { Sidebar } from "./Sidebar";
import { ChatbotButton } from "./ChatbotButton";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Sidebar />
      <main className="ml-64 pt-24 p-8">{children}</main>
      <ChatbotButton />
    </div>
  );
}
