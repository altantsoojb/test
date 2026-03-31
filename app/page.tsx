import Image from "next/image";
import Standoff2LoadingScreen from "./components/loading-screen";

export default function Home() {
  return (
    <div className="h-screen w-screen flex items-center justify-center p-0 m-0">
        <Standoff2LoadingScreen />
    </div>
  );
}
