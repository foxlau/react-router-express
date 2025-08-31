import { Link } from "react-router";
import { buttonVariants } from "~/components/ui/button";
import type { Route } from "./+types/not-found";

export const meta: Route.MetaFunction = () => [{ title: "Not Found" }];

export default function NotFound() {
	return (
		<div className="space-y-4 p-12">
			<h1 className="font-bold text-2xl">Not Found</h1>
			<p className="text-base">The page you are looking for does not exist.</p>
			<Link to="/" className={buttonVariants({ variant: "outline" })}>
				Go to home
			</Link>
		</div>
	);
}
