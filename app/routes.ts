import { index, type RouteConfig, route } from "@react-router/dev/routes";

export default [
	index("routes/home.tsx"),

	// 404 Not Found
	route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
