import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { saveMedia } from "@/server/content-actions";
import { requirePermission } from "@/server/session";

export default async function MediaPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  await requirePermission("content.write");
  const query = await searchParams;
  const assets = await prisma.mediaAsset.findMany({ orderBy: { createdAt: "asc" } });
  return (
    <div className="stack">
      <PageIntro
        kicker="Media"
        title="Named marks"
        lede="This register records a name and a path. It does not upload a file."
      />
      <Flash saved={query.saved} error={query.error} savedMessage="Media register saved." />
      {assets.map((asset) => (
        <form key={asset.id} action={saveMedia} className="panel fields">
          <input type="hidden" name="id" value={asset.id} />
          <div className="inline-fields">
            <label>
              Name
              <input name="name" defaultValue={asset.name} />
            </label>
            <label>
              Path
              <input name="path" defaultValue={asset.path} />
            </label>
          </div>
          <label>
            Mime
            <input name="mime" defaultValue={asset.mime} />
          </label>
          <label>
            Note
            <input name="note" defaultValue={asset.note} />
          </label>
          <button className="btn btn-violet" type="submit">
            Save mark
          </button>
        </form>
      ))}
      <form action={saveMedia} className="panel fields">
        <h2>Add a mark</h2>
        <div className="inline-fields">
          <label>
            Name
            <input name="name" required />
          </label>
          <label>
            Path
            <input name="path" placeholder="/practice" required />
          </label>
        </div>
        <label>
          Mime
          <input name="mime" defaultValue="text/html" />
        </label>
        <label>
          Note
          <input name="note" />
        </label>
        <button className="btn btn-violet" type="submit">
          Register mark
        </button>
      </form>
    </div>
  );
}
