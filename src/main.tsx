import { render } from "@solidjs/web";
import { createMemo } from "solid-js";
import { createRootRoute, createRoute, createRouter, Link, Outlet, RouterProvider, type AnyRoute } from "@tanstack/solid-router";

const sleep = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));

const rootRoute = createRootRoute();

const layout: AnyRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "layout",
  // Its `isFetching` is written while the navigation to /b is held.
  beforeLoad: () => sleep(1),
  component: () => (
    <>
      <Link to="/a">A</Link> <Link to="/b">B</Link> <Link to="/c">C</Link>{" "}
      <button onClick={() => router.invalidate()}>invalidate</button>
      <Outlet />
    </>
  ),
});

const a = createRoute({ getParentRoute: () => layout, path: "/a", component: () => <h1>A</h1> });

const b = createRoute({
  getParentRoute: () => layout,
  path: "/b",
  // Suspends as it renders, so Solid holds the commit for a second.
  component: () => {
    const text = createMemo(() => sleep(1000).then(() => "B"));
    return <h1>{text()}</h1>;
  },
});

const c = createRoute({
  getParentRoute: () => layout,
  path: "/c",
  // Still loading when /b lands.
  loader: () => sleep(2000),
  component: () => <h1>C</h1>,
});

const router = createRouter({
  routeTree: rootRoute.addChildren([layout.addChildren([a, b, c])]),
  defaultErrorComponent: ({ error }) => <p>Error: {error.message}</p>,
});

render(() => <RouterProvider router={router} />, document.getElementById("app")!);
