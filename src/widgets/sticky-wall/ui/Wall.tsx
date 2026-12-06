"use client";

import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  EmptyState,
  Note,
  type NotePosition,
  type PublicNote,
} from "@/entities/note";
import { NoteForm, type SubmittedNote } from "@/features/submit-note";
import "@/shared/styles/wall.css";
import { clamp, hashStr, mulberry32 } from "@/shared/lib/scatter";

const NOTE_W = 230;
const NOTE_H = 150;
const PAD = 16;
const MOBILE_BP = 640;
const DRAG_THRESHOLD = 4;
const HOME = { x: PAD, y: PAD };

interface Pos {
  x: number;
  y: number;
}

interface DragSession {
  kind: "note" | "new";
  id: string;
  pointerStartX: number;
  pointerStartY: number;
  originX: number;
  originY: number;
  moved: boolean;
}

interface WallProperties {
  initialNotes: PublicNote[];
}

export function Wall({ initialNotes }: WallProperties) {
  const [notes, setNotes] = useState<PublicNote[]>(initialNotes);
  const [width, setWidth] = useState(0);
  const [positions, setPositions] = useState<Record<string, NotePosition>>({});
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [blankPos, setBlankPos] = useState<Pos>(HOME);

  const canvasReference = useRef<HTMLDivElement>(null);
  const dialogReference = useRef<HTMLDialogElement>(null);
  const dragReference = useRef<DragSession | null>(null);
  const manualReference = useRef<Record<string, Pos>>({});
  const blankPosReference = useRef<Pos>(HOME);
  const dropPosReference = useRef<Pos | null>(null);
  const suppressClickReference = useRef(false);

  const idsKey = notes.map((n) => n.id).join(",");

  function isMobile(): boolean {
    return typeof window !== "undefined" && window.innerWidth <= MOBILE_BP;
  }

  function setBlank(pos: Pos) {
    blankPosReference.current = pos;
    setBlankPos(pos);
  }

  function clampToCanvas(pos: Pos): Pos {
    const element = canvasReference.current;
    const w = element ? element.clientWidth : width;
    const h = element ? element.clientHeight : 0;

    return {
      x: clamp(pos.x, PAD, Math.max(PAD, w - NOTE_W - PAD)),
      y: clamp(pos.y, PAD, Math.max(PAD, h - NOTE_H - PAD)),
    };
  }

  function openDialog() {
    dialogReference.current?.showModal();
  }

  function closeDialog() {
    dialogReference.current?.close();
  }

  useLayoutEffect(() => {
    const element = canvasReference.current;
    if (!element) return;
    const update = () => {
      setWidth(element.clientWidth);
    };

    update();

    const observer = new ResizeObserver(update);

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

  const canvasHeight = useMemo(() => {
    if (width <= 0) return 0;
    const perRow = Math.max(1, Math.floor(width / (NOTE_W + 24)));
    const rows = Math.max(1, Math.ceil((notes.length + 1) / perRow)); // +1 for the blank note

    return Math.max(rows * (NOTE_H + 48) + 80, 360);
  }, [width, notes.length]);

  // Deterministic per-note layout: same id → same scatter. Manual positions
  // (drags + drops) override the deterministic base and survive recompute.
  useEffect(() => {
    if (width <= 0) return;
    const maxX = Math.max(PAD, width - NOTE_W - PAD);
    const maxY = Math.max(PAD, canvasHeight - NOTE_H - PAD);
    const next: Record<string, NotePosition> = {};

    notes.forEach((note, index) => {
      const rng = mulberry32(hashStr(note.id));
      const base = {
        x: PAD + rng() * (maxX - PAD),
        y: PAD + rng() * (maxY - PAD),
      };
      const rotate = -6 + rng() * 12;
      const manual = manualReference.current[note.id];

      next[note.id] = {
        x: manual ? manual.x : base.x,
        y: manual ? manual.y : base.y,
        rotate,
        zIndex: notes.length - index, // newer notes sit on top
      };
    });
    setPositions(next);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [width, canvasHeight, idsKey]);

  // Single set of window listeners; the live drag lives in a ref.
  useEffect(() => {
    const move = (event: PointerEvent) => {
      const session = dragReference.current;
      if (!session) return;
      const dx = event.clientX - session.pointerStartX;
      const dy = event.clientY - session.pointerStartY;
      if (Math.abs(dx) > DRAG_THRESHOLD || Math.abs(dy) > DRAG_THRESHOLD)
        session.moved = true;
      const x = session.originX + dx;
      const y = session.originY + dy;

      if (session.kind === "new") {
        setBlank({ x, y });

        return;
      }

      manualReference.current[session.id] = { x, y };
      setPositions((previous) => {
        const current = previous[session.id];
        if (!current) return previous;

        return { ...previous, [session.id]: { ...current, x, y } };
      });
    };

    const end = () => {
      const session = dragReference.current;
      if (!session) return;
      dragReference.current = null;
      setDraggingId(null);

      if (session.kind === "new") {
        if (session.moved) {
          dropPosReference.current = clampToCanvas(blankPosReference.current);
          suppressClickReference.current = true; // a click fires after the drag; ignore it
          openDialog();
        }

        setBlank(HOME);
      }
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", end);

    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", end);
      window.removeEventListener("pointercancel", end);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleNotePointerDown(
    event: ReactPointerEvent<HTMLDivElement>,
    id: string,
  ) {
    if (isMobile()) return; // stacked layout, no drag
    const pos = positions[id];
    if (!pos) return;
    event.preventDefault();
    dragReference.current = {
      kind: "note",
      id,
      pointerStartX: event.clientX,
      pointerStartY: event.clientY,
      originX: pos.x,
      originY: pos.y,
      moved: false,
    };
    setDraggingId(id);
    setPositions((previous) => {
      const current = previous[id];

      return current
        ? { ...previous, [id]: { ...current, zIndex: 9999 } }
        : previous;
    });
  }

  function handleBlankPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (isMobile()) return; // tap is handled by the click fallback
    event.preventDefault();
    dragReference.current = {
      kind: "new",
      id: "__new__",
      pointerStartX: event.clientX,
      pointerStartY: event.clientY,
      originX: blankPosReference.current.x,
      originY: blankPosReference.current.y,
      moved: false,
    };
    setDraggingId("__new__");
  }

  function handleBlankClick() {
    if (suppressClickReference.current) {
      suppressClickReference.current = false;

      return;
    }

    dropPosReference.current = null;
    openDialog();
  }

  function handleBlankKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      dropPosReference.current = null;
      openDialog();
    }
  }

  function handleDialogClick(event: ReactMouseEvent<HTMLDialogElement>) {
    if (event.target === dialogReference.current) closeDialog(); // backdrop click
  }

  function handleSubmitted(submitted: SubmittedNote) {
    if (submitted.status === "approved") {
      if (dropPosReference.current)
        manualReference.current[submitted.noteId] = dropPosReference.current;
      const optimistic: PublicNote = {
        id: submitted.noteId,
        name: submitted.name,
        topic: submitted.topic,
        body: submitted.body,
        createdAt: new Date().toISOString(),
      };

      setNotes((previous) => [optimistic, ...previous]);
    }

    dropPosReference.current = null;
  }

  const blankStyle = {
    left: `${blankPos.x}px`,
    top: `${blankPos.y}px`,
    transform: "rotate(-2deg)",
    zIndex: 10001,
  };

  return (
    <div className="wall">
      <div
        className="wall-canvas"
        ref={canvasReference}
        style={canvasHeight ? { height: `${canvasHeight}px` } : undefined}
      >
        <div
          className={`wall-note wall-note--new${draggingId === "__new__" ? " is-dragging" : ""}`}
          style={blankStyle}
          role="button"
          tabIndex={0}
          aria-label="leave a note"
          onPointerDown={handleBlankPointerDown}
          onClick={handleBlankClick}
          onKeyDown={handleBlankKeyDown}
        >
          <span className="wall-note--new__label">+ leave a note</span>
          <span className="wall-note--new__hint">
            drag me onto the wall · or tap
          </span>
        </div>

        {notes.length === 0 && <EmptyState />}

        {notes.map((note) => {
          const position = positions[note.id];

          return (
            position && (
              <Note
                key={note.id}
                note={note}
                position={position}
                dragging={draggingId === note.id}
                onPointerDown={handleNotePointerDown}
              />
            )
          );
        })}
      </div>

      <dialog
        ref={dialogReference}
        className="wall-dialog"
        onClick={handleDialogClick}
      >
        <div className="wall-dialog__panel">
          <div className="wall-dialog__head">
            <span className="wall-dialog__title">leave a note</span>
            <button
              className="wall-dialog__close"
              type="button"
              aria-label="close"
              onClick={closeDialog}
            >
              ×
            </button>
          </div>
          <NoteForm onSubmitted={handleSubmitted} />
        </div>
      </dialog>
    </div>
  );
}
