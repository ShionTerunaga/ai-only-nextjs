import { PicsumView } from "@/features/picsum/model/model-view";
import { APIRes } from "@/features/picsum/model/model-res";

export function parsePicsumApi(items: APIRes): Array<PicsumView> {
  return items.map((it) => {
    // APIRes のフィールドは既にスキーマで検証済みなので直接参照
    return {
      id: it.id,
      author: it.author,
      width: it.width,
      height: it.height,
      url: it.url,
      downloadUrl: it.download_url,
    };
  });
}
