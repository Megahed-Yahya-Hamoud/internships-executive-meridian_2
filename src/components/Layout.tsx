import React from "react";
import Footer from "./Footer";
import Header from "./Header";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="em-shell">
      <Header />
      <main className="em-main">{children}</main>
      <Footer />
    </div>
  );
}
