"use client";
import { useRef, useState } from "react";
import { Download, Upload } from "lucide-react";
import { useProgress } from "./persistence-ui";
import { writeProgress, type Progress } from "../lib/persistence";
import {
  isEmptyProgress,
  mergeProgress,
  parseProgressFile,
  progressFileName,
  replaceProgress,
  serializeProgress,
  summarizeProgress,
} from "../lib/progress-transfer";

const plural = (n: number, one: string, many: string) =>
  `${n} ${n === 1 ? one : many}`;

function describe(p: Progress): string {
  const s = summarizeProgress(p);
  return [
    plural(s.bookmarks, "saved record", "saved records"),
    plural(s.lessons, "completed lesson", "completed lessons"),
    plural(s.scenarios, "explored exercise", "explored exercises"),
    ...(s.responses
      ? [plural(s.responses, "written answer", "written answers")]
      : []),
    plural(s.recent, "recent reading", "recent readings"),
  ].join(", ");
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

type Pending = { progress: Progress; exportedAt: string | null; name: string };
type Message = { tone: "done" | "error"; text: string };

/**
 * Download this browser's progress as a file, or restore it from one. The
 * file never leaves the reader's device: it is written and read locally.
 */
export function ProgressTransfer() {
  const progress = useProgress();
  const input = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState<Pending | null>(null);
  const [message, setMessage] = useState<Message | null>(null);
  const empty = isEmptyProgress(progress);

  function download() {
    const now = new Date();
    const url = URL.createObjectURL(
      new Blob([serializeProgress(progress, now)], {
        type: "application/json",
      }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = progressFileName(now);
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 0);
    setPending(null);
    setMessage({
      tone: "done",
      text: `Downloaded ${link.download}. Keep it somewhere safe, or open this page in another browser and restore from it.`,
    });
  }

  async function choose(file: File | undefined) {
    if (input.current) input.current.value = "";
    if (!file) return;
    setPending(null);
    let text: string;
    try {
      text = await file.text();
    } catch {
      setMessage({ tone: "error", text: "This file could not be read." });
      return;
    }
    const parsed = parseProgressFile(text);
    if (!parsed.ok) {
      setMessage({ tone: "error", text: parsed.error });
      return;
    }
    setMessage(null);
    setPending({ ...parsed, name: file.name });
  }

  function apply(mode: "merge" | "replace") {
    if (!pending) return;
    const imported = pending.progress;
    const saved = writeProgress((current) =>
      mode === "merge"
        ? mergeProgress(current, imported)
        : replaceProgress(current, imported),
    );
    setPending(null);
    setMessage(
      saved
        ? {
            tone: "done",
            text: `Progress restored. This browser now holds ${describe(
              mode === "merge" ? mergeProgress(progress, imported) : imported,
            )}.`,
          }
        : {
            tone: "error",
            text: "Browser storage is unavailable. Your progress could not be restored.",
          },
    );
  }

  return (
    <div className="progress-transfer">
      <p>
        Your progress stays in this browser and is lost if its storage is
        cleared. Download a copy to keep it, or to carry it to another browser
        or device. The file is made and read on your device; nothing is sent
        anywhere.
      </p>
      <p className="small muted" data-testid="progress-summary">
        {empty
          ? "This browser holds no progress yet."
          : `This browser holds ${describe(progress)}.`}
      </p>
      <div className="progress-transfer-actions">
        <button
          type="button"
          className="button"
          onClick={download}
          disabled={empty}
        >
          <Download size={16} /> Download my progress
        </button>
        <button
          type="button"
          className="button secondary"
          onClick={() => input.current?.click()}
        >
          <Upload size={16} /> Restore from a file
        </button>
        <input
          ref={input}
          type="file"
          accept="application/json,.json"
          aria-label="Progress file to restore"
          hidden
          onChange={(e) => void choose(e.target.files?.[0])}
        />
      </div>
      {pending && (
        <div className="progress-transfer-confirm">
          <p>
            <strong>{pending.name}</strong>
            {pending.exportedAt
              ? `, downloaded on ${formatDate(pending.exportedAt)},`
              : ""}{" "}
            holds {describe(pending.progress)}.
          </p>
          {empty ? (
            <div className="progress-transfer-actions">
              <button
                type="button"
                className="button"
                onClick={() => apply("replace")}
              >
                Restore this progress
              </button>
              <button
                type="button"
                className="button secondary"
                onClick={() => setPending(null)}
              >
                Cancel
              </button>
            </div>
          ) : (
            <>
              <p className="small">
                Add it to what this browser already holds, or replace this
                browser&apos;s progress with the file. Replacing cannot be
                undone unless you download a copy first.
              </p>
              <div className="progress-transfer-actions">
                <button
                  type="button"
                  className="button"
                  onClick={() => apply("merge")}
                >
                  Add to this browser&apos;s progress
                </button>
                <button
                  type="button"
                  className="button secondary"
                  onClick={() => apply("replace")}
                >
                  Replace this browser&apos;s progress
                </button>
                <button
                  type="button"
                  className="button secondary"
                  onClick={() => setPending(null)}
                >
                  Cancel
                </button>
              </div>
            </>
          )}
        </div>
      )}
      {/* The live region stays mounted so that screen readers announce
          each new confirmation; errors are announced as alerts. */}
      <div role="status" className="progress-transfer-message done">
        {message?.tone === "done" && <p>{message.text}</p>}
      </div>
      {message?.tone === "error" && (
        <p role="alert" className="progress-transfer-message error">
          {message.text}
        </p>
      )}
    </div>
  );
}
