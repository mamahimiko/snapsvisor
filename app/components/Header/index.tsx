import { List } from "lucide-react";

type HeaderType = {
  handleMenu: () => void;
  restart: () => void;
};

const Header = ({ handleMenu, restart }: HeaderType) => {
  return (
    <header className="relative flex items-center md:justify-center bg-indigo-950 py-5">
      <div className="ubuntu-bold md:text-center text-white px-4 ">
        <h1
          onClick={restart}
          className="text-4xl uppercase text-amber-200 tracking-wide cursor-pointer"
        >
          SnapsVisor
        </h1>
        <h2 className="mt-1 text-lg lg:text-2xl">
          - Which song will we drink to next? -
        </h2>
      </div>
      <div
        data-testid="menu-button"
        onClick={handleMenu}
        className="absolute right-2 md:right-6 text-white transition-colors hover:text-amber-200 cursor-pointer"
      >
        <List size={32} />
      </div>
    </header>
  );
};

export default Header;
