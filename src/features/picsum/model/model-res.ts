import { z } from "zod";

// API の生データ：picsum.photos/v2/list のスキーマ
export const PicsumAPIScheme = z.array(
  z.object({
    id: z.string(),
    author: z.string(),
    width: z.number(),
    height: z.number(),
    url: z.string(),
    download_url: z.string(),
  })
);

export type APIRes = z.infer<typeof PicsumAPIScheme>;
