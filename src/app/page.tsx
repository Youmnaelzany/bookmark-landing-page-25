import BookmarkManger from "../components/BookmarkManger";
import Download from "../components/Download";
import Features from "../components/Features";
import Header from "../components/Header";

export default function Home() {
  return (
    <main className="">
      <Header />
      <BookmarkManger />
      <Features />
      <Download />
    </main>
  );
}
