"use client";
import { useState } from "react";
import DisplaySong from "./components/DisplaySong.tsx";
import Header from "./components/Header";
import { songList } from "@/app/data/songlist";
import { songType } from "./types/songType.js";
import DisplayEnd from "./components/DisplayEnd/";
import Image from "next/image";
import Menu from "./components/Menu";
import { shuffleSongs } from "./utils/shuffleSongs.ts";

export default function Home() {
  const [currentSongIndex, setCurrenSongIndex] = useState<number>(0);
  const [clickCount, setClickCount] = useState<number>(0);
  const [randomSongList, setRandomSongList] = useState<songType[]>([]);
  const [showMenu, setShowMenu] = useState<boolean>(false);
  const [seletedMenuId, setSelectedMenuId] = useState<number | undefined>(
    undefined,
  );
  const [selectedFromMenu, setSelectedFromMenu] = useState<boolean>(false);

  const handleClick = () => {
    if (clickCount === 0) {
      const newSongList = shuffleSongs(songList);
      setRandomSongList(newSongList);
    }

    if (clickCount > 0) {
      setCurrenSongIndex(currentSongIndex + 1);
    }
    setClickCount(clickCount + 1);

    if (showMenu) {
      setShowMenu(false);
    }
  };

  const handleRestart = () => {
    setCurrenSongIndex(0);
    setClickCount(0);
    setSelectedFromMenu(false);

    if (showMenu) {
      setShowMenu(false);
    }
  };

  const handleMenu = () => {
    setShowMenu((open) => !open);
  };

  const handleSelectMenu = (id: number) => {
    setRandomSongList(songList);
    setSelectedMenuId(id);
    setClickCount(1);
    setSelectedFromMenu(true);

    if (showMenu) {
      setShowMenu(false);
    }
  };

  return (
    <div className="h-screen">
      <Header handleMenu={handleMenu} restart={handleRestart} />
      <Menu
        handleClose={handleMenu}
        selectedMenu={handleSelectMenu}
        isOpen={showMenu}
      />
      <main className="flex flex-col items-center text-center text-indigo-900">
        {clickCount === 0 ? (
          <div className="py-10 ubuntu-bold">
            <Image
              data-testid="home-image"
              src="/crayfish.jpg"
              width={500}
              height={500}
              alt="crayfish"
            />
            <div className="py-5 flex flex-col gap-3">
              <h2 className="text-5xl ranchers">Ready for some snaps?</h2>
              <p className="text-3xl">Let the singing begin!</p>
            </div>
            <div className="py-10">
              <button
                onClick={handleClick}
                className="bg-red-500 hover:bg-red-700 text-white text-2xl font-bold py-4 px-20 rounded-full ranchers"
              >
                Start drinking!
              </button>
            </div>
          </div>
        ) : selectedFromMenu ? (
          <DisplaySong
            thisSongList={randomSongList.filter(
              (song) => song.id === seletedMenuId,
            )}
            handleClick={handleClick}
            SongIndex={0}
            restart={handleRestart}
            isFromMenu={selectedFromMenu}
          />
        ) : clickCount < songList.length + 1 ? (
          <DisplaySong
            thisSongList={randomSongList}
            handleClick={handleClick}
            SongIndex={currentSongIndex}
            restart={handleRestart}
            isFromMenu={selectedFromMenu}
          />
        ) : (
          <DisplayEnd restart={handleRestart} />
        )}
      </main>
    </div>
  );
}
