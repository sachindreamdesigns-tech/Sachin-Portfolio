import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/features/home/home-page";

// Any address the site doesn't know shows the home page, as it always has.
export const Route = createFileRoute("/$")({ component: HomePage });
