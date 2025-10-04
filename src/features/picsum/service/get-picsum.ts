import { PicsumAPIScheme } from "@/features/picsum/model/model-res";
import { parsePicsumApi } from "@/features/picsum/utils/parse-api";
import { createResult, Result } from "@/utils/result";
import { HttpError } from "@/utils/error/http";
import { isHttpStatus } from "@/utils/error/is-http-status";
import { PicsumView } from "@/features/picsum/model/model-view";
import { appConfig } from "@/shared/config/config";
import { Option, OPTION_NONE } from "@/utils/option";

export async function getPicsum(
  cache?: RequestCache
): Promise<Result<Array<PicsumView>, HttpError>> {
  const url: Option<string> = appConfig.picsumApi;

  if (url.kind === OPTION_NONE) {
    return createResult.ng(
      new HttpError({
        status: 404,
        message: "パスを設定してください"
      })
    );
  }

  const res = await fetch(url.value, {
    cache
  });

  if (!res.ok) {
    const status = res.status;

    if (!isHttpStatus(status)) {
      return createResult.ng(
        new HttpError({
          status: 501,
          message: "ステータスコードの定義が間違えています",
        })
      );
    }

    return createResult.ng(
      new HttpError({
        status,
        message: "httpエラーです",
      })
    );
  }

  const resValue = await res.json();

  const judge = PicsumAPIScheme.safeParse(resValue);

  if (judge.error !== undefined) {
    return createResult.ng(
      new HttpError({
        status: 500,
        message: "スキームが間違っています。",
      })
    );
  }

  const okValue = judge.data;

  const parsed = parsePicsumApi(okValue);

  return createResult.ok(parsed);
}
