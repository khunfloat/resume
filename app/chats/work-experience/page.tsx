import { Footer } from "@/components/footer";
import Content from "./content.mdx";

export default function Home() {
  return (
    <>
      <div className="mx-auto min-w-[50%] max-w-[50%]">
        <Content />
      </div>

      <Footer />
    </>
  );
}
