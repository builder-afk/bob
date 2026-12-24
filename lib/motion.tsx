"use client";

// Small entrance, change and exit animations, run by the browser itself.
// Pages arrive fully visible: what is already on screen never waits for scripts to appear,
// and only what comes in later (by scrolling, opening or navigating) is animated.

import {
  Children,
  createContext,
  createElement,
  isValidElement,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
  type Ref,
  type RefObject,
} from "react";

type Value = number | string | number[];

interface Transition {
  duration?: number;
  delay?: number;
  ease?: string | number[];
  type?: "spring" | "tween";
  bounce?: number;
  damping?: number;
  stiffness?: number;
  staggerChildren?: number;
}

type Pose = {
  opacity?: number;
  x?: number;
  y?: number;
  scale?: number | number[];
  scaleX?: number;
  rotate?: number;
  width?: number | string;
  height?: number | string;
  background?: string;
  strokeDashoffset?: number;
  transition?: Transition;
};

export type Variants = Record<string, Pose>;

interface MotionProps {
  initial?: Pose | string;
  animate?: Pose | string;
  exit?: Pose;
  whileInView?: Pose | string;
  viewport?: { once?: boolean; margin?: string };
  variants?: Variants;
  transition?: Transition;
}

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
const noSubscribe = () => () => {};
const SMOOTH = "cubic-bezier(0.16, 1, 0.3, 1)";

const isEmpty = (pose?: Pose) => !pose || Object.keys(pose).every((key) => key === "transition");
const last = (value: Value) => (Array.isArray(value) ? value[value.length - 1] : value);

/** The CSS for a pose. With `keepRest`, resting values are written out, as an animation needs them. */
function toCss(pose: Pose, keepRest: boolean, step?: number): CSSProperties {
  const css: Record<string, string | number> = {};
  const moves: string[] = [];
  for (const [key, raw] of Object.entries(pose)) {
    if (key === "transition" || raw === undefined) continue;
    const value = Array.isArray(raw) && step !== undefined ? raw[step] : last(raw as Value);
    if (key === "x") moves.push(value === 0 ? "" : `translateX(${value}px)`);
    else if (key === "y") moves.push(value === 0 ? "" : `translateY(${value}px)`);
    else if (key === "scale" || key === "scaleX") moves.push(value === 1 ? "" : `${key}(${value})`);
    else if (key === "rotate") moves.push(value === 0 ? "" : `rotate(${value}deg)`);
    else if (!keepRest && ((key === "opacity" && value === 1) || value === "auto")) continue;
    else css[key] = (key === "width" || key === "height") && typeof value === "number" ? `${value}px` : value;
  }
  const transform = moves.filter(Boolean).join(" ");
  if (transform) css.transform = transform;
  else if (keepRest && moves.length > 0) css.transform = "none";
  return css;
}

function toTiming({ duration, delay = 0, ease, type, bounce, damping = 30, stiffness = 100 }: Transition = {}): KeyframeAnimationOptions {
  const springy = type === "spring" && (bounce !== undefined || damping / (2 * Math.sqrt(stiffness)) < 0.6);
  const easing = springy
    ? "cubic-bezier(0.34, 1.56, 0.64, 1)"
    : Array.isArray(ease)
      ? `cubic-bezier(${ease.join(", ")})`
      : ease === "easeInOut"
        ? "ease-in-out"
        : ease === "easeOut"
          ? "ease-out"
          : SMOOTH;
  return { duration: (duration ?? 0.45) * 1000, delay: delay * 1000, easing, fill: "backwards" };
}

function setRef(ref: Ref<HTMLElement> | undefined, node: HTMLElement | null) {
  if (typeof ref === "function") ref(node);
  else if (ref) (ref as RefObject<HTMLElement | null>).current = node;
}

const lessMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Builds the animation between two poses. An "auto" height is measured. */
function animateBetween(element: Element, from: Pose, to: Pose, timing: KeyframeAnimationOptions) {
  const frame = (pose: Pose, step?: number) => {
    const css = toCss(pose, true, step) as Record<string, string | number>;
    if (css.height === "auto") css.height = `${element.scrollHeight}px`;
    return css as Keyframe;
  };
  const steps = Math.max(0, ...Object.values(to).map((value) => (Array.isArray(value) ? value.length : 0)));
  const frames = steps ? Array.from({ length: steps }, (_, step) => frame(to, step)) : [frame(from), frame(to)];
  return element.animate(frames, timing);
}

const isOnScreen = (element: Element) => {
  const box = element.getBoundingClientRect();
  return box.top < window.innerHeight && box.bottom > 0;
};

/** An element whose children come in one after another, in page order. */
class Group {
  private members = new Set<(delay: number) => void>();
  private shown = false;

  /** Runs `play` in turn. Returns false when the group is already showing. */
  join(play: (delay: number) => void) {
    if (!this.shown) this.members.add(play);
    return !this.shown;
  }
  leave(play: (delay: number) => void) {
    this.members.delete(play);
  }
  show(stagger = 0) {
    this.shown = true;
    let index = 0;
    this.members.forEach((play) => play(index++ * stagger));
    this.members.clear();
  }
}
const GroupContext = createContext<Group | null>(null);

/** Exit animations to finish before a removed element goes. */
const PresenceContext = createContext<Set<() => Promise<unknown>> | null>(null);

function useMotion({ initial, animate, exit, whileInView, viewport, variants, transition }: MotionProps, ref?: Ref<HTMLElement>) {
  const element = useRef<HTMLElement | null>(null);
  const parent = useContext(GroupContext);
  const presence = useContext(PresenceContext);
  const [group] = useState(() => new Group());
  // True for what came with the page, false for anything added afterwards.
  const cameWithPage = useSyncExternalStore(noSubscribe, () => false, () => true);
  const [startedWithPage] = useState(cameWithPage);

  const follows = Boolean(variants && parent && initial === undefined && animate === undefined && whileInView === undefined);
  const pose = (value?: Pose | string) => (typeof value === "string" ? variants?.[value] : value);
  const from = follows ? variants?.hidden : pose(initial);
  const target = follows ? variants?.show : (pose(whileInView) ?? pose(animate));
  const waiting = isEmpty(target);
  const goal = waiting ? undefined : target;
  const timing = goal?.transition ?? transition;

  const latest = useRef({ from, goal, timing, exit, viewport });
  useIsoLayoutEffect(() => {
    latest.current = { from, goal, timing, exit, viewport };
  });

  const held = useRef<Animation | null>(null);
  const previous = useRef<Pose | undefined>(undefined);
  const goalKey = JSON.stringify(goal);
  const onScroll = whileInView !== undefined;

  // The entrance.
  useIsoLayoutEffect(() => {
    const node = element.current;
    const { from, goal, timing, viewport } = latest.current;
    previous.current = goal;
    if (!node || lessMotion() || !from) {
      group.show();
      return;
    }
    if (startedWithPage && isOnScreen(node)) {
      group.show();
      return;
    }

    const rest = goal ?? Object.fromEntries(Object.keys(from).map((key) => [key, key.startsWith("scale") || key === "opacity" ? 1 : 0]));
    const entrance = animateBetween(node, from, rest, toTiming(timing));
    const play = (delay = 0) => {
      if (delay) entrance.effect?.updateTiming({ delay: delay * 1000 });
      entrance.play();
      group.show(timing?.staggerChildren);
    };

    let observer: IntersectionObserver | undefined;
    if (follows && parent) {
      if (parent.join(play)) entrance.pause();
    } else if (onScroll) {
      entrance.pause();
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          observer?.disconnect();
          play();
        },
        { rootMargin: viewport?.margin ?? "0px" },
      );
      observer.observe(node);
    } else if (!goal) {
      // Nothing to move to yet, so it stays at its first frame until there is.
      entrance.pause();
      held.current = entrance;
    } else {
      play();
    }

    return () => {
      observer?.disconnect();
      parent?.leave(play);
      held.current = null;
      entrance.cancel();
    };
  }, [follows, group, onScroll, parent, startedWithPage]);

  // Later changes.
  useIsoLayoutEffect(() => {
    const node = element.current;
    const { goal, from, timing } = latest.current;
    const before = previous.current;
    if (!node || JSON.stringify(before) === goalKey) return;
    previous.current = goal;
    if (held.current) {
      held.current.play();
      held.current = null;
      return;
    }
    // What was already on screen is where it should be.
    if (!goal || lessMotion() || (!before && from)) return;
    animateBetween(node, before ?? goal, goal, toTiming(timing));
  }, [goalKey]);

  // The exit.
  const hasExit = exit !== undefined;
  useIsoLayoutEffect(() => {
    if (!presence || !hasExit) return;
    const leave = () => {
      const node = element.current;
      const { exit, goal, timing } = latest.current;
      if (!node || !exit || lessMotion()) return Promise.resolve();
      return animateBetween(node, goal ?? {}, exit, { ...toTiming({ ...timing, delay: 0 }), fill: "forwards" }).finished.catch(() => undefined);
    };
    presence.add(leave);
    return () => {
      presence.delete(leave);
    };
  }, [presence, hasExit]);

  const attach = useCallback(
    (node: HTMLElement | null) => {
      element.current = node;
      setRef(ref, node);
    },
    [ref],
  );

  return [attach, group, goal ? toCss(goal, false) : undefined] as const;
}

type Tag = "div" | "section" | "aside" | "h1" | "h2" | "h3" | "p" | "span" | "button" | "tr" | "circle";

type MotionTagProps<T extends Tag> = Omit<ComponentPropsWithoutRef<T>, keyof MotionProps> & MotionProps & { ref?: Ref<HTMLElement> };

function motionTag<T extends Tag>(tag: T) {
  function MotionElement({ initial, animate, exit, whileInView, viewport, variants, transition, style, ref, children, ...rest }: MotionTagProps<T>) {
    const [attach, group, motionStyle] = useMotion({ initial, animate, exit, whileInView, viewport, variants, transition }, ref);
    const node = createElement(tag as string, { ...rest, ref: attach, style: { ...motionStyle, ...(style as CSSProperties) } }, children as ReactNode);
    return variants && initial !== undefined ? <GroupContext.Provider value={group}>{node}</GroupContext.Provider> : node;
  }
  MotionElement.displayName = `motion.${tag}`;
  return MotionElement;
}

export const motion = {
  div: motionTag("div"),
  section: motionTag("section"),
  aside: motionTag("aside"),
  h1: motionTag("h1"),
  h2: motionTag("h2"),
  h3: motionTag("h3"),
  p: motionTag("p"),
  span: motionTag("span"),
  button: motionTag("button"),
  tr: motionTag("tr"),
  circle: motionTag("circle"),
};

function Present({ leaving, onGone, children }: { leaving: boolean; onGone: () => void; children: ReactNode }) {
  const [exits] = useState(() => new Set<() => Promise<unknown>>());
  const gone = useRef(onGone);
  useIsoLayoutEffect(() => {
    gone.current = onGone;
  });
  useIsoLayoutEffect(() => {
    if (!leaving) return;
    let current = true;
    Promise.all([...exits].map((exit) => exit())).then(() => {
      if (current) gone.current();
    });
    return () => {
      current = false;
    };
  }, [exits, leaving]);
  return <PresenceContext.Provider value={exits}>{children}</PresenceContext.Provider>;
}

const elementsOf = (children: ReactNode) => Children.toArray(children).filter(isValidElement) as ReactElement[];

/** Keeps removed children until their exit animations end. With "wait", the next one comes in after that. */
export function AnimatePresence({ children, mode = "sync" }: { children?: ReactNode; mode?: "sync" | "wait" }) {
  const [state, setState] = useState<{ children: ReactNode; leaving: ReactElement[] }>({ children, leaving: [] });

  let { leaving } = state;
  if (state.children !== children) {
    const keys = new Set(elementsOf(children).map((child) => child.key));
    const removed = elementsOf(state.children).filter((child) => !keys.has(child.key));
    const stillLeaving = leaving.filter((child) => !keys.has(child.key));
    // While waiting, a child that was never shown has nothing to animate out.
    leaving = mode === "wait" && stillLeaving.length > 0 ? stillLeaving : [...stillLeaving, ...removed];
    setState({ children, leaving });
  }

  const present = mode === "wait" && leaving.length > 0 ? [] : elementsOf(children);
  const remove = (key: ReactElement["key"]) => setState((now) => ({ ...now, leaving: now.leaving.filter((child) => child.key !== key) }));

  // One list, so that an element keeps its place and state when it starts to leave.
  const list = [...present.map((child) => ({ child, isLeaving: false })), ...leaving.map((child) => ({ child, isLeaving: true }))];
  return list.map(({ child, isLeaving }) => (
    <Present key={child.key} leaving={isLeaving} onGone={() => remove(child.key)}>
      {child}
    </Present>
  ));
}
