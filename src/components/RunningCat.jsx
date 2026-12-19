import { useEffect, useRef, useState } from "react";

const OBSTACLE_SELECTOR = [
  "header",
  ".hero h1",
  ".hero .eyebrow",
  ".hero h2",
  ".typewriter-line",
  ".hero-description",
  ".hero-buttons",
  ".hero-stats",
  ".avatar-circle",
  ".orbit-icon",
  ".section-kicker",
  ".section-heading h2",
  ".section-description",
  ".about-card",
  ".engineering-values-card",
  ".skill-card",
  ".capabilities-heading",
  ".capabilities-showcase",
  ".capability-card",
  ".project-filters",
  ".project-card",
  ".github-card",
  ".dsa-card",
  ".contact-socials",
  ".footer",
].join(",");

function randomBetween(min, max) {
  return Math.random() * Math.max(0, max - min) + min;
}

function getCatSize() {
  return window.innerWidth <= 700
    ? { width: 15, height: 13 }
    : { width: 28, height: 23 };
}

function getEdgePadding() {
  return window.innerWidth <= 700 ? 0 : 4;
}

function getCatGap() {
  return window.innerWidth <= 700 ? 0 : 4;
}

function getObstacles() {
  const gap = getCatGap();
  return Array.from(document.querySelectorAll(OBSTACLE_SELECTOR)).flatMap((element) => {
    if (getComputedStyle(element).display === "none") return [];
    const rect = element.getBoundingClientRect();
    if (!rect.width || !rect.height) return [];
    return [{
      left: rect.left - gap,
      right: rect.right + gap,
      top: rect.top - gap,
      bottom: rect.bottom + gap,
    }];
  });
}

function isBlocked(x, y, size, obstacles, otherPosition) {
  const right = x + size.width;
  const bottom = y + size.height;
  const edgePadding = getEdgePadding();
  if (
    x < edgePadding ||
    y < edgePadding ||
    right > window.innerWidth - edgePadding ||
    bottom > window.innerHeight - edgePadding
  ) {
    return true;
  }

  if (obstacles.some((box) =>
    x < box.right && right > box.left && y < box.bottom && bottom > box.top
  )) {
    return true;
  }

  if (otherPosition) {
    const otherSize = getCatSize();
    const gap = getCatGap() * 2;
    const minDistance = window.innerWidth <= 700 ? 75 : 145;
    const centerX = x + size.width / 2;
    const centerY = y + size.height / 2;
    const otherCenterX = otherPosition.x + otherSize.width / 2;
    const otherCenterY = otherPosition.y + otherSize.height / 2;
    if (Math.hypot(centerX - otherCenterX, centerY - otherCenterY) < minDistance) {
      return true;
    }
    return (
      x < otherPosition.x + otherSize.width + gap &&
      right + gap > otherPosition.x &&
      y < otherPosition.y + otherSize.height + gap &&
      bottom + gap > otherPosition.y
    );
  }

  return false;
}

function pathIsClear(start, end, size, obstacles, otherPosition) {
  const distance = Math.hypot(end.x - start.x, end.y - start.y);
  const steps = Math.max(1, Math.ceil(distance / 8));
  for (let step = 1; step <= steps; step += 1) {
    const progress = step / steps;
    const x = start.x + (end.x - start.x) * progress;
    const y = start.y + (end.y - start.y) * progress;
    if (isBlocked(x, y, size, obstacles, otherPosition)) return false;
  }
  return true;
}

function findPosition(start, otherPosition, obstacles, size) {
  const edgePadding = getEdgePadding();
  const maxX = window.innerWidth - size.width - edgePadding;
  const maxY = window.innerHeight - size.height - edgePadding;
  const candidates = Array.from({ length: 120 }, () => ({
    x: randomBetween(edgePadding, maxX),
    y: randomBetween(edgePadding, maxY),
  }));
  const edgeCandidates = [edgePadding, maxX].flatMap((x) =>
    Array.from({ length: 24 }, () => ({
      x,
      y: randomBetween(edgePadding, maxY),
    })),
  );
  if (window.innerWidth <= 700) {
    candidates.unshift(...edgeCandidates);
  } else {
    candidates.push(...edgeCandidates);
  }

  for (const candidate of candidates) {
    if (isBlocked(candidate.x, candidate.y, size, obstacles, otherPosition)) continue;
    if (start && !pathIsClear(start, candidate, size, obstacles, otherPosition)) continue;
    return candidate;
  }
  return null;
}

function CatSprite({ index, elementRef }) {
  return (
    <div
      className={`running-cat running-cat-${index + 1}`}
      ref={elementRef}
      aria-hidden="true"
    >
      <svg viewBox="0 0 32 26" focusable="false">
        <g className="cat-run-frame cat-run-frame-a">
          <path d="M4 13 2 7l7 2c4-3 10-3 14 0l6-3-2 8c1 5-2 9-8 9H11c-5 0-8-4-7-10Z" fill="#fff" />
          <path d="m6 10-1-6 6 4m13 0 5-4-1 7" fill="#fff" />
          <path d="M11 22v3m5-3v3m7-3v3" stroke="#fff" strokeWidth="2" />
          <path d="M8 14h2m12 0h2" stroke="#12121a" strokeWidth="1.5" />
          <path d="M4 14 1 12m3 5-3 1" stroke="#fff" strokeLinecap="square" strokeWidth="2" />
        </g>
        <g className="cat-run-frame cat-run-frame-b">
          <path d="M4 13 2 7l7 2c4-3 10-3 14 0l6-3-2 8c1 5-2 9-8 9H11c-5 0-8-4-7-10Z" fill="#fff" />
          <path d="m6 10-1-6 6 4m13 0 5-4-1 7" fill="#fff" />
          <path d="M11 22v3m5-3v-2m7 2v3" stroke="#fff" strokeWidth="2" />
          <path d="M8 14h2m12 0h2" stroke="#12121a" strokeWidth="1.5" />
          <path d="M4 14 1 12m3 5-3 1" stroke="#fff" strokeLinecap="square" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function RunningCat() {
  const catRefs = useRef([]);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateEnabled = () => {
      setEnabled(!motionPreference.matches && window.innerWidth >= 360);
    };
    updateEnabled();
    motionPreference.addEventListener("change", updateEnabled);
    window.addEventListener("resize", updateEnabled);
    return () => {
      motionPreference.removeEventListener("change", updateEnabled);
      window.removeEventListener("resize", updateEnabled);
    };
  }, []);

  useEffect(() => {
    const cats = catRefs.current;
    if (!enabled || cats.some((cat) => !cat)) return undefined;

    const positions = [null, null];
    const targets = [null, null];
    const pausesUntil = [0, 0];
    const directions = [1, -1];
    const speeds = [82, 126];
    let obstacles = [];
    let lastObstacleUpdate = 0;
    let frameId;
    let previousTime = 0;

    const chooseTarget = (index, time, size) => {
      const otherIndex = 1 - index;
      targets[index] = positions[index]
        ? findPosition(positions[index], positions[otherIndex], obstacles, size)
        : findPosition(null, positions[otherIndex], obstacles, size);
      if (!targets[index]) pausesUntil[index] = time + 300;
    };

    const animate = (time) => {
      if (!previousTime) previousTime = time;
      const deltaSeconds = Math.min((time - previousTime) / 1000, 0.04);
      previousTime = time;
      if (time - lastObstacleUpdate >= 250) {
        obstacles = getObstacles();
        lastObstacleUpdate = time;
      }

      const size = getCatSize();
      cats.forEach((cat, index) => {
        const otherIndex = 1 - index;
        const otherPosition = positions[otherIndex];
        if (!positions[index]) {
          if (time < pausesUntil[index]) return;
          positions[index] = findPosition(null, otherPosition, obstacles, size);
          cat.style.visibility = positions[index] ? "visible" : "hidden";
          if (!positions[index]) {
            pausesUntil[index] = time + 500;
            return;
          }
        } else if (isBlocked(
          positions[index].x,
          positions[index].y,
          size,
          obstacles,
          otherPosition,
        )) {
          positions[index] = null;
          targets[index] = null;
          pausesUntil[index] = time + 300;
          cat.style.visibility = "hidden";
          return;
        }

        if (!targets[index] && time >= pausesUntil[index]) {
          chooseTarget(index, time, size);
        }

        const target = targets[index];
        if (target && time >= pausesUntil[index]) {
          const dx = target.x - positions[index].x;
          const dy = target.y - positions[index].y;
          const distance = Math.hypot(dx, dy);
          if (distance < 3) {
            positions[index] = target;
            targets[index] = null;
            pausesUntil[index] = time + randomBetween(400, 1100);
          } else {
            directions[index] = dx < 0 ? -1 : 1;
            const step = Math.min(distance, speeds[index] * deltaSeconds);
            const next = {
              x: positions[index].x + (dx / distance) * step,
              y: positions[index].y + (dy / distance) * step,
            };
            if (pathIsClear(positions[index], next, size, obstacles, positions[otherIndex])) {
              positions[index] = next;
            } else {
              targets[index] = null;
            }
          }
        }

        if (positions[index]) {
          cat.style.transform =
            `translate3d(${positions[index].x}px, ${positions[index].y}px, 0) scaleX(${directions[index]})`;
        }
      });
      frameId = window.requestAnimationFrame(animate);
    };

    const onScroll = () => {
      lastObstacleUpdate = 0;
      targets[0] = null;
      targets[1] = null;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    frameId = window.requestAnimationFrame(animate);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="running-cats" aria-hidden="true">
      {[0, 1].map((index) => (
        <CatSprite
          key={index}
          index={index}
          elementRef={(element) => {
            catRefs.current[index] = element;
          }}
        />
      ))}
    </div>
  );
}

export default RunningCat;
