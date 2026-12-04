import { useEffect, useRef, useState } from "react";
import { FiBookOpen, FiExternalLink, FiMove, FiPlay } from "react-icons/fi";
import "./ContextCursor.css";

const hints = {
  video: { Icon: FiPlay, label: "Play video" },
  scroll: { Icon: FiMove, label: "Scroll sideways" },
  read: { Icon: FiBookOpen, label: "Read more" },
  close: { Icon: FiBookOpen, label: "Read less" },

  link: { Icon: FiExternalLink, label: "Open link" },
};

function getHint(target) {
  if (!(target instanceof Element)) return null;
  if (
    target.closest(
      "dialog, iframe, video[controls], input, textarea, select, [contenteditable], :disabled",
    )
  )
    return null;

  if (target.closest('[data-cursor="video"], video')) return "video";
  if (target.closest("img, picture")) return null;

  const summary = target.closest("summary");
  if (summary) return summary.parentElement.open ? "close" : "read";

  const link = target.closest("a[href]");
  if (link && /^(read|learn|discover)\b/i.test(link.textContent.trim()))
    return "read";

  const track = target.closest("[data-scroll-track]");
  if (track && track.scrollWidth > track.clientWidth + 1) return "scroll";

  const controlledTrack = target.closest("button[aria-controls]");
  if (
    controlledTrack &&
    document
      .getElementById(controlledTrack.getAttribute("aria-controls"))
      ?.hasAttribute("data-scroll-track")
  )
    return "scroll";

  return null;
}

export default function ContextCursor() {
  const cursor = useRef(null);
  const [hint, setHint] = useState(null);

  useEffect(() => {
    const mouse = window.matchMedia(
      "(any-hover: hover) and (any-pointer: fine)",
    );
    const badge = cursor.current;
    let position = null;

    function hide() {
      position = null;
      setHint(null);
    }

    function update(target) {
      setHint(getHint(target));
    }

    function move(event) {
      if (
        !mouse.matches ||
        event.pointerType !== "mouse" ||
        event.buttons ||
        document.querySelector("dialog[open]")
      ) {
        hide();
        return;
      }

      const { clientX: x, clientY: y } = event;
      position = { x, y };
      badge.style.left = `${x}px`;
      badge.style.top = `${y}px`;
      badge.dataset.flipX = x > window.innerWidth - 180;
      badge.dataset.flipY = y > window.innerHeight - 60;
      update(event.target);
    }

    function refresh() {
      if (position) update(document.elementFromPoint(position.x, position.y));
    }

    function leave(event) {
      if (!event.relatedTarget) hide();
    }

    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerout", leave);
    document.addEventListener("pointerdown", hide);
    document.addEventListener("keydown", hide);
    document.addEventListener("scroll", refresh, {
      capture: true,
      passive: true,
    });
    window.addEventListener("resize", hide);
    window.addEventListener("blur", hide);
    return () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerout", leave);
      document.removeEventListener("pointerdown", hide);
      document.removeEventListener("keydown", hide);
      document.removeEventListener("scroll", refresh, true);
      window.removeEventListener("resize", hide);
      window.removeEventListener("blur", hide);
    };
  }, []);

  const active = hints[hint];
  return (
    <div
      ref={cursor}
      className="context-cursor"
      data-hint={hint}
      aria-hidden="true"
      hidden={!hint}
    >
      {active && (
        <>
          <active.Icon size={17} />
          {active.label}
        </>
      )}
    </div>
  );
}
