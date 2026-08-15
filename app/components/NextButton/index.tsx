import { Martini } from "lucide-react";

type NextButtonType = {
  handleClick: () => void;
};

const NextButton = ({ handleClick }: NextButtonType) => {
  return (
    <div className="flex justify-center">
      <button
        data-testid="next_button"
        onClick={handleClick}
        className="flex justify-center bg-red-500 hover:bg-red-700 text-white font-bold py-4 px-6 rounded ubuntu-bold w-50 gap-2"
      >
        <p className="text-lg">Next song!</p>
        <Martini />
      </button>
    </div>
  );
};

export default NextButton;
