import BodyHome from "./body-home";
import SearchHeader from "./search-home";

export default function MainHome() {
  return (
    <div className="bg-white min-h-screen ">
      <SearchHeader />
      <BodyHome />
    </div>
  );
}
