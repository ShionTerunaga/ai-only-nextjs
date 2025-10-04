import { CardListView } from "@/components/view";
import { getCharacter } from "@/features/harry-potter";
import { ja } from "@/shared/lang/ja";
import { RESULT_NG } from "@/utils/result";

async function SingleDynamicPotter() {
  // Next.js app router の page コンポーネント内で動的フェッチを行うために
  // cache オプションに "no-store" を渡して再検証なしで常にフェッチする。
  const potters = await getCharacter("no-store");

  if (potters.kind === RESULT_NG) {
    return <div>error</div>;
  }

  return (
    <CardListView
      potters={potters.value}
      title={ja.app.home.toSingleDynamicPotter}
    />
  );
}

export default SingleDynamicPotter;
