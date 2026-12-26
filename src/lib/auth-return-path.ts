export function getAuthReturnPath() {
  const returnTo = new URLSearchParams(window.location.search).get("returnTo");
  if (!returnTo?.startsWith("/") || returnTo.startsWith("//")) return "/";

  try {
    const destination = new URL(returnTo, window.location.origin);
    return destination.origin === window.location.origin
      ? `${destination.pathname}${destination.search}${destination.hash}`
      : "/";
  } catch {
    return "/";
  }
}

export function getAuthRoute(path: "/sign-in" | "/sign-up") {
  return `${path}?returnTo=${encodeURIComponent(getAuthReturnPath())}`;
}
