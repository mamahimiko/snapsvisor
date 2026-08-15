import Image from "next/image";
import { RefreshCw } from "lucide-react";

type DisplayEndType = {
  restart: () => void;
};

const DisplayEnd = ({ restart }: DisplayEndType) => {
  return (
    <div className="py-10 flex flex-col items-center ubuntu-bold">
      <p data-testid="song_end" className="text-2xl">
        All songs are done!
      </p>
      <h2 className="text-5xl">Drunk Already?</h2>
      <Image
        src="/drunk_crayfish.jpg"
        width={500}
        height={500}
        alt="drunk crayfish"
        className="p-4"
      />
      <div className="">
        <p className="p-5 text-3xl">Time for water and maybe a snack?</p>
        <div className="flex justify-center">
          <button
            onClick={restart}
            className="flex items-center bg-blue-900 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded cursor-pointer gap-2"
          >
            <RefreshCw />
            Back to start
          </button>
        </div>
      </div>
    </div>
  );
};

export default DisplayEnd;
