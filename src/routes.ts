import type { LabId, SubjectId } from "./types";
import { isLabId, isSubject } from "./util";
import { subjectOf } from "./types";

export type Route =
  | { kind: "home" }
  | { kind: "subject"; subject: SubjectId }
  | { kind: "lab"; subject: SubjectId; lab: LabId };

/** Clean share URLs: / , /chemistry , /chemistry/fibres */
export function pathFor(route: Route): string {
  if (route.kind === "home") return "/";
  if (route.kind === "subject") return `/${route.subject}`;
  return `/${route.subject}/${route.lab}`;
}

export function parseRoute(url: URL = new URL(window.location.href)): Route {
  const parts = url.pathname.replace(/\/+$/, "").split("/").filter(Boolean);
  const qLab = url.searchParams.get("lab");
  const qSubject = url.searchParams.get("subject");

  // Prefer path segments; keep old ?subject=&lab= links working
  if (parts.length >= 2 && isSubject(parts[0]) && isLabId(parts[1])) {
    return { kind: "lab", subject: parts[0], lab: parts[1] };
  }
  if (parts.length === 1 && isSubject(parts[0])) {
    return { kind: "subject", subject: parts[0] };
  }
  if (isLabId(qLab)) {
    return { kind: "lab", subject: subjectOf(qLab), lab: qLab };
  }
  if (isSubject(qSubject)) {
    return { kind: "subject", subject: qSubject };
  }
  return { kind: "home" };
}

export function pushRoute(route: Route): void {
  const url = new URL(window.location.href);
  url.pathname = pathFor(route);
  url.searchParams.delete("lab");
  url.searchParams.delete("subject");
  // keep ?lang= if present
  window.history.pushState(route, "", url);
}
