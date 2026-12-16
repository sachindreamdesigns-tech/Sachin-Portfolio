import { createFileRoute } from "@tanstack/react-router";
import { LabPage } from "@/features/lab/lab-page";

export const Route = createFileRoute("/lab")({ component: LabPage });
