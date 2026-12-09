import { createContext, useContext } from "react";
import type { ContentMap } from "@/lib/content";

export const ContentContext = createContext<ContentMap>({});
export const useContentMap = () => useContext(ContentContext);
