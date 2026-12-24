"use client";

// A project card that previews its clip on hover, and the dialog that plays it in full.
// Used by the home page and the builder profiles.

import { useEffect, useRef, useState } from "react";
import NearImage from "@/components/ui/NearImage";
import Link from "next/link";
import { Building2, ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import type { BuilderProject } from "@/store/useBuilderStore";

/** With a builder, the dialog links to their profile. */
type Project = BuilderProject & { builderName?: string; builderId?: string };

export const statusLabel = (project: Project) => (project.status === "completed" ? "Completed" : "In progress");

export function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const [previewing, setPreviewing] = useState(false);
  const [ready, setReady] = useState(false);

  const stop = () => {
    setPreviewing(false);
    setReady(false);
  };

  return (
    <button
      type="button"
      onClick={() => {
        stop();
        onOpen();
      }}
      onPointerEnter={(event) => event.pointerType === "mouse" && setPreviewing(true)}
      onPointerLeave={stop}
      className="group block w-full rounded-xl text-left sm:rounded-2xl"
    >
      <span className="relative block aspect-[3/4] overflow-hidden rounded-xl bg-gray-200 outline outline-2 outline-offset-2 outline-transparent transition-[outline-color] duration-300 group-hover:outline-[#F26522] sm:rounded-2xl">
        <NearImage src={project.thumbnail} alt="" sizes="(min-width: 768px) 320px, 50vw" className="object-cover" />
        {previewing && (
          <video
            src={project.videoUrl}
            autoPlay
            loop
            muted
            playsInline
            onPlaying={() => setReady(true)}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`}
          />
        )}
        <span className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-black/35 text-white backdrop-blur-md transition-colors group-hover:bg-[#F26522]">
          <Play className="h-3.5 w-3.5 translate-x-px fill-current" />
        </span>
      </span>
      <span className="mt-4 block font-heading text-[21px] italic leading-tight text-gray-900 sm:text-[25px]">{project.name}</span>
      <span className="mt-1.5 block text-[13px] text-gray-600 sm:text-[14px]">
        {project.type} in {project.location}
      </span>
    </button>
  );
}

export function ProjectPlayer({ project, onStep, onClose }: { project: Project; onStep: (step: 1 | -1) => void; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  // A native modal dialog keeps focus inside and closes on Esc. Focus starts on "next", so the
  // arrow keys change project straight away, and goes back to the card afterwards.
  useEffect(() => {
    const dialog = dialogRef.current;
    const opener = document.activeElement;
    dialog?.showModal();
    nextRef.current?.focus({ preventScroll: true });
    const { overflow } = document.documentElement.style;
    document.documentElement.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.documentElement.style.overflow = overflow;
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, []);

  const facts = [
    { label: "Status", value: statusLabel(project) },
    { label: "Floors", value: project.floors },
    { label: "Rooms", value: project.rooms },
    { label: "Views", value: project.views.toLocaleString("en-IN") },
  ];
  const stepClass =
    "grid h-11 w-11 place-items-center rounded-full border border-gray-200 text-gray-900 transition-colors hover:border-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F26522]";

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="project-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => event.target === event.currentTarget && onClose()}
      onKeyDown={(event) => {
        // Inside the video, the arrow keys belong to its own controls.
        if (event.target instanceof HTMLVideoElement) return;
        if (event.key === "ArrowRight") onStep(1);
        if (event.key === "ArrowLeft") onStep(-1);
      }}
      className="m-auto max-h-[94dvh] w-[min(94vw,860px)] overflow-y-auto rounded-2xl bg-white p-0 shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm sm:rounded-3xl"
    >
      <div className="grid sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <video
          key={project.id}
          src={project.videoUrl}
          poster={project.thumbnail}
          autoPlay
          controls
          playsInline
          className="h-[44dvh] w-full bg-black object-contain sm:h-[min(76dvh,720px)]"
        />
        <div className="flex flex-col p-6 sm:p-9">
          <button type="button" onClick={onClose} aria-label="Close" className={`${stepClass} absolute right-4 top-4 bg-white`}>
            <X className="h-4 w-4" />
          </button>
          <p className="pr-12 text-[14px] text-gray-600">
            {project.type} in {project.location}
          </p>
          <h3 id="project-title" className="mt-2 text-balance pr-8 font-heading text-3xl italic leading-[1.05] text-gray-900 sm:text-[42px]">
            {project.name}
          </h3>
          <dl className="mt-6 border-t border-gray-200">
            {facts.map(({ label, value }) => (
              <div key={label} className="flex items-baseline gap-4 border-b border-gray-200 py-3">
                <dt className="w-20 shrink-0 text-[13px] text-gray-600">{label}</dt>
                <dd className="text-[14px] font-semibold text-gray-900">{value}</dd>
              </div>
            ))}
          </dl>
          {project.builderId && (
            <Link
              href={`/builders/${project.builderId}`}
              className="mt-6 inline-flex items-center gap-2 self-start text-[14px] font-semibold text-gray-900 underline decoration-[#F26522] underline-offset-4 hover:text-[#F26522]"
            >
              <Building2 className="h-4 w-4 shrink-0" /> See {project.builderName}
            </Link>
          )}
          <div className="mt-8 flex gap-2 sm:mt-auto">
            <button type="button" onClick={() => onStep(-1)} aria-label="Previous project" className={stepClass}>
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button ref={nextRef} type="button" onClick={() => onStep(1)} aria-label="Next project" className={stepClass}>
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
