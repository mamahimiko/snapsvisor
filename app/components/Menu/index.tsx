import { songList } from "@/app/data/songlist";
import { X } from "lucide-react";
import Image from "next/image";

type MenuType = {
  handleClose: () => void;
  selectedMenu: (id: number) => void;
  isOpen: boolean;
};

const Menu = ({ handleClose, selectedMenu, isOpen }: MenuType) => {
  return (
    <div
      data-testid="sidebar"
      aria-hidden={!isOpen}
      className={`fixed top-0 left-0 h-full w-64 bg-white z-50 shadow-lg transform transition-transform duration-300 ease-in-out ubuntu-bold ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div
        onClick={handleClose}
        className="flex justify-end p-3 cursor-pointer"
      >
        <X />
      </div>
      <div className="p-2 my-2 text-2xl text-red-600 font-bold">
        <h3>Snaps Song List</h3>
      </div>
      {songList.map((list, index) => (
        <div
          data-testid="song"
          onClick={() => selectedMenu(list.id)}
          key={index}
          className="p-2 cursor-pointer hover:bg-gray-100 hover:text-red-600  text-indigo-900"
        >
          {list.song}
        </div>
      ))}
      <div>
        <Image
          src="/sidebar-crayfish.png"
          width={550}
          height={550}
          alt="crayfish"
          data-testid="Sidebar-crayfish"
        />
      </div>
    </div>
  );
};

export default Menu;
