import { useEffect } from "react";

export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title ? `${title}, Sachin M` : "Sachin M, product designer and frontend developer";
  }, [title]);
}
