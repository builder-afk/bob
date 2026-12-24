"use client";

import { useRef, useState } from "react";
import { Maximize2, RotateCcw, Sparkles, Upload } from "lucide-react";
import {
  AS_PHOTOGRAPHED,
  ROOMS,
  sampleFurnitureLayer,
  sampleVariation,
  type RoomId,
} from "@/lib/data/roomVisualizerData";
import { piecesForLook, spotsForLook } from "@/lib/data/visualizerShop";
import CartBar from "./CartBar";
import FullView from "./room-visualizer/FullView";
import OptionPicker from "./room-visualizer/OptionPicker";
import RoomPicker from "./room-visualizer/RoomPicker";
import RoomViewport, { type ViewMode } from "./room-visualizer/RoomViewport";
import ViewModes from "./room-visualizer/ViewModes";
import { pairKey, PHOTO_ACCEPT, useUploadedRoom } from "./room-visualizer/useUploadedRoom";

const WORKING = {
  segmenting: "Finding the floor and furniture in your photo…",
  generating: "Laying the new floor, then placing the furniture. This can take a minute or more.",
};

const byId = <T extends { id: string }>(options: T[], id: string) =>
  options.find((option) => option.id === id) ?? options[0];

/**
 * Switch floor tiles and furniture in a photo while its walls, ceiling and windows stay
 * fixed. The sample rooms are pre-generated and instant; an uploaded photo is generated live.
 */
export default function RoomVisualizer() {
  const { room: ownRoom, task, error, upload, changeRoomType, generate, clear } = useUploadedRoom();
  const [roomId, setRoomId] = useState<RoomId>("living-room");
  const [floorId, setFloorId] = useState("herringbone-oak");
  const [furnitureId, setFurnitureId] = useState(AS_PHOTOGRAPHED);
  const [selectedFurnitureIds, setSelectedFurnitureIds] = useState<string[]>([]);
  const [mode, setMode] = useState<ViewMode>("after");
  const [fullView, setFullView] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  const sample = byId(ROOMS, roomId);
  const isMultiFurniture = sample.furnitureMode === "multi";
  // Live generation always changes both, so options without a prompt are left out.
  const floors = ownRoom ? sample.floors.filter((option) => option.prompt) : sample.floors;
  const styles = ownRoom ? sample.furniture.filter((option) => option.prompt) : sample.furniture;
  const floor = byId(floors, floorId);
  const furniture = styles.length > 0 ? byId(styles, furnitureId) : null;
  const effectiveFurnitureId = furniture?.id ?? AS_PHOTOGRAPHED;
  const activeMultiFurniture = styles.filter((option) => selectedFurnitureIds.includes(option.id));
  const combinedMultiKey = activeMultiFurniture.map((option) => option.id).join("+") || "empty";
  const combinedMultiOption = {
    id: combinedMultiKey,
    name: activeMultiFurniture.map((option) => option.name).join(", ") || "Empty",
    detail: "",
    image: "",
    prompt: activeMultiFurniture.map((option) => option.prompt).filter(Boolean).join(", and "),
  };

  const photo = ownRoom?.photo ?? sample.photo;
  const finished = ownRoom
    ? ownRoom.results[pairKey(floor.id, isMultiFurniture ? combinedMultiKey : effectiveFurnitureId)]
    : sampleVariation(sample, floor.id, isMultiFurniture ? AS_PHOTOGRAPHED : effectiveFurnitureId);
  const overlayLayers =
    !ownRoom && isMultiFurniture
      ? activeMultiFurniture.map((option) => sampleFurnitureLayer(sample, option.id))
      : [];
  const { width, height } = ownRoom ?? sample;
  const noFurnitureFound = ownRoom?.masks?.furniture_coverage === 0;

  const preload = (nextFloor: string, nextFurniture: string) => {
    if (ownRoom) return;
    if (isMultiFurniture) {
      new Image().src = sampleVariation(sample, nextFloor, AS_PHOTOGRAPHED);
      if (nextFurniture !== AS_PHOTOGRAPHED) new Image().src = sampleFurnitureLayer(sample, nextFurniture);
    } else {
      new Image().src = sampleVariation(sample, nextFloor, nextFurniture);
    }
  };
  const chooseRoom = (id: RoomId) => {
    if (id === roomId) return;
    const next = byId(ROOMS, id);
    setRoomId(id);
    // Keep the floor if the next room offers it. Every room starts with its own furniture.
    if (!next.floors.some((option) => option.id === floorId)) setFloorId(next.floors[1].id);
    setFurnitureId(AS_PHOTOGRAPHED);
    setSelectedFurnitureIds(next.furnitureMode === "multi" ? next.furniture.map((option) => option.id) : []);
    void changeRoomType(id);
  };
  const select = (change: () => void) => {
    change();
    if (mode === "before") setMode("after");
  };
  const toggleFurniture = (id: string) => {
    select(() =>
      setSelectedFurnitureIds((current) =>
        current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
      )
    );
  };

  const activeFurnitureSummary = isMultiFurniture
    ? activeMultiFurniture.map((option) => option.name).join(", ") || "Empty"
    : (furniture?.name ?? "Empty");

  // The icons sit on the furniture that can be seen, so there are none while comparing.
  const shownFurnitureId = mode === "before" ? AS_PHOTOGRAPHED : effectiveFurnitureId;
  const spots = ownRoom ? [] : spotsForLook(roomId, shownFurnitureId);

  const viewport = (
    <RoomViewport
      key={photo}
      photo={photo}
      variation={finished ?? photo}
      overlayLayers={overlayLayers}
      width={width}
      height={height}
      description={
        finished ? `${sample.name}. Floor: ${floor.name}. Furniture: ${activeFurnitureSummary}.` : "The room as photographed"
      }
      mode={mode}
      busy={task && WORKING[task]}
    />
  );

  return (
    <>
      <RoomPicker
        title={ownRoom ? "What room is in your photo?" : "Room"}
        rooms={ROOMS}
        selectedId={roomId}
        disabled={task !== null}
        onSelect={chooseRoom}
      />
      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,19rem)] lg:gap-10">
        {/* On a phone this column dissolves, so the picture can stay pinned while the choices scroll. */}
        <div className="contents lg:sticky lg:top-28 lg:block lg:min-w-0 lg:space-y-4 lg:self-start">
          <div className="sticky top-[44px] z-10 bg-[#faf5f0] py-2 lg:static lg:p-0">
            <div className="relative">
              {viewport}
              <button
                type="button"
                onClick={() => setFullView(true)}
                className="absolute bottom-3 right-3 flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-white px-4 text-[15px] font-medium text-[#50372b] shadow-lg transition-colors hover:text-[#C2410C] sm:bottom-5 sm:right-5"
              >
                <Maximize2 className="h-4 w-4 text-[#F26522]" />
                Full view
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <ViewModes mode={mode} onChange={setMode} />

            <div className="flex flex-wrap gap-2">
              {ownRoom && (
                <button
                  type="button"
                  onClick={clear}
                  className="flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full px-4 text-[15px] font-medium text-[#50372b] hover:bg-[#50372b]/8"
                >
                  <RotateCcw className="h-4 w-4" />
                  Back to samples
                </button>
              )}
              <button
                type="button"
                onClick={() => fileInput.current?.click()}
                className="flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full border border-[#50372b]/20 bg-white px-5 text-[15px] font-medium text-[#50372b] transition-colors hover:border-[#F26522]"
              >
                <Upload className="h-4 w-4 text-[#F26522]" />
                {ownRoom ? "Change photo" : "Use my own room"}
              </button>
              <input
                ref={fileInput}
                type="file"
                accept={PHOTO_ACCEPT}
                aria-label="Room photo"
                className="hidden"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  event.target.value = ""; // so the same file can be chosen again
                  if (file) void upload(file, roomId);
                }}
              />
            </div>
          </div>

          {error && (
            <p role="alert" className="rounded-2xl border border-[#F26522]/40 bg-[#F26522]/10 px-4 py-3 text-[15px] text-[#50372b]">
              {error}
            </p>
          )}
          <p className="text-[14px] leading-relaxed text-[#50372b]/70">
            {ownRoom
              ? "Your photo is sent to fal.ai, our image service, to make the pictures. Results are AI-generated, so check a real sample before you buy."
              : "The sample pictures were made in advance. Tile colours on screen are a guide, so check a real sample before you buy."}
          </p>
        </div>

        <div className="space-y-8">
          <OptionPicker
            title="Floor"
            options={floors}
            selectedId={floor.id}
            disabled={task !== null}
            onSelect={(id) => select(() => setFloorId(id))}
            onPreview={(id) => preload(id, effectiveFurnitureId)}
          />
          {styles.length > 0 && (isMultiFurniture ? (
            <OptionPicker
              title="Furniture"
              options={styles}
              selectedIds={selectedFurnitureIds}
              disabled={task !== null || noFurnitureFound}
              onSelect={toggleFurniture}
              onPreview={(id) => preload(floor.id, id)}
              onClearAll={() => select(() => setSelectedFurnitureIds([]))}
              onSelectAll={() => select(() => setSelectedFurnitureIds(styles.map((option) => option.id)))}
              helperText="Use one piece at a time or combine any of them together."
            />
          ) : (
            <OptionPicker
              title="Furniture"
              options={styles}
              selectedId={effectiveFurnitureId}
              disabled={task !== null || noFurnitureFound}
              onSelect={(id) => select(() => setFurnitureId(id))}
              onPreview={(id) => preload(floor.id, id)}
            />
          ))}
          {noFurnitureFound && (
            <p className="text-[14px] leading-relaxed text-[#50372b]/70">
              We found no furniture in this photo, so only the floor will change.
            </p>
          )}
          {ownRoom?.masks && !finished && (isMultiFurniture ? activeMultiFurniture.length > 0 : furniture !== null) && (
            <button
              type="button"
              disabled={task !== null}
              onClick={() => {
                setMode("after");
                if (isMultiFurniture) {
                  void generate(floor, combinedMultiOption);
                } else if (furniture) {
                  void generate(floor, furniture);
                }
              }}
              className="flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#F26522] px-6 text-[16px] font-bold text-white transition-colors hover:bg-[#e05a1a] disabled:cursor-wait disabled:opacity-60"
            >
              <Sparkles className="h-4 w-4" />
              {task === "generating" ? "Generating…" : "Generate this look"}
            </button>
          )}
        </div>
      </div>
      {fullView && (
        <FullView
          title={sample.name}
          look={`${floor.name}, ${activeFurnitureSummary}`}
          spots={mode === "compare" ? [] : spots}
          pieces={spots.length > 0 ? [] : piecesForLook(roomId, effectiveFurnitureId)}
          ratio={width / height}
          controls={<ViewModes mode={mode} onChange={setMode} />}
          onClose={() => setFullView(false)}
        >
          {viewport}
        </FullView>
      )}
      <CartBar />
    </>
  );
}
