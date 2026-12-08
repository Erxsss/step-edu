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
            "https://i.pinimg.com/736x/69/5d/0b/695d0b4e1774a1cddf306a136c9b4486.jpg",
        }}
      />
    </div>
  );
}
