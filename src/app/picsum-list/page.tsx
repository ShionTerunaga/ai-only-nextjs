import { Card } from "@/components/layout";
import { GridBox, Heading } from "@/components/ui";
import FontCenter from "@/components/ui/center/font-center/font-center";
import { ja } from "@/shared/lang/ja";
import { getPicsum } from "@/features/picsum";
import { RESULT_NG } from "@/utils/result";

async function PicsumListPage() {
    const picsum = await getPicsum("no-store");

    if (picsum.kind === RESULT_NG) {
        return <div>error</div>;
    }

    return (
        <section>
            <FontCenter>
                <Heading>{ja.app.home.openPopup}</Heading>
            </FontCenter>

            <GridBox>
                {picsum.value.map((item) => (
                    <Card
                        key={item.id}
                        src={item.downloadUrl}
                        alt={item.author}
                        title={item.author}
                        srcWidth={200}
                        srcHeight={150}
                        boxHeight={260}
                    />
                ))}
            </GridBox>
        </section>
    );
}

export default PicsumListPage;
