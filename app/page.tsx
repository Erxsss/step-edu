import Image from "next/image";
import { AppSidebar } from "./_components/sidebar/page";

export default function Home() {
  return (
    <div>
      <AppSidebar
        user={{
          name: "Erkhes",
          email: "erkhessw@gmail.com",
          avatarUrl:
            "",
        }}
      />
    </div>
  );
}
