
import AddUsers from "./components/AddUsers";
import DisplayUsers from "./components/DisplayUsers";


export default function Home() {
  return (
    <div className="container overflow-hidden">
      <div className="w-full border border-orange-300 p-5 rounded">
        <AddUsers />
      </div>
      <div className="w-full border border-orange-300 p-5 mt-5 rounded">
        <DisplayUsers />
      </div>
    </div>
  );
}
