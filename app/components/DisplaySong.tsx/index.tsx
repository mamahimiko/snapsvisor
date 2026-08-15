import NextButton from "../NextButton";
import { RefreshCw } from "lucide-react";
import { songType } from "@/app/types/songType";

type DisplaySongType = {
  handleClick: () => void;
  SongIndex: number;
  thisSongList: songType[];
  restart: () => void;
  isFromMenu: boolean;
};

const DisplaySong = ({
  handleClick,
  SongIndex,
  restart,
  thisSongList,
  isFromMenu,
}: DisplaySongType) => {
  return (
    <div className="flex flex-col py-4 md:py-8">
      <div className="flex flex-col gap-2 p-4">
        <div className="self-center md:pb-10">
          {isFromMenu === false && (
            <p
              data-testid="song_number"
              className="bg-red-500 hover:bg-red-700 text-white rounded-full w-20 font-bold p-0.5"
            >
              0{SongIndex + 1} / 10
            </p>
          )}
        </div>
        <div className="h-15 md:h-4 flex items-center text-center justify-center">
          <h2
            data-testid="song_name"
            className="text-4xl font-bold ubuntu-bold"
          >
            {thisSongList[SongIndex].song}
          </h2>
        </div>
        <p data-testid="song_melody" className="open-sans">
          Melody: {thisSongList[SongIndex].melody}
        </p>
      </div>
      <div className="flex justify-center p-4">
        <div className="relative border-2 rounded-2xl border-amber-300 w-80 h-93 p-4 md:w-100 md:h-100">
          <div className="absolute -top-3 left-4 bg-amber-300 rounded-full w-20 text-center">
            <p className="ubuntu-bold">Lyric</p>
          </div>
          <div className="h-full flex items-center justify-center">
            <p data-testid="song_lyric" className="open-sans">
              {thisSongList[SongIndex].lyric.split("\n").map((line, index) => (
                <span key={index}>
                  {line}
                  <br />
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-3 pt-6">
        {isFromMenu === false && <NextButton handleClick={handleClick} />}

        <div className="self-center">
          <button
            onClick={restart}
            className="flex gap-2 font-bold cursor-pointer hover:text-indigo-700"
          >
            Back to start
            <RefreshCw />
          </button>
        </div>
      </div>
    </div>
  );
};

export default DisplaySong;
