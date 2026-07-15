import { Mail, MailOpen } from "lucide-react";
import { connectDB } from "@/lib/db/mongoose";
import { MessageModel } from "@/lib/db/models";
import { toggleMessageRead, deleteMessage } from "@/app/dashboard/actions";
import {
  DangerSubmit,
  EmptyState,
  PageHeader,
} from "@/components/dashboard/ui";

interface MessageView {
  id: string;
  name: string;
  email: string;
  subject: string;
  body: string;
  read: boolean;
  createdAt: string;
}

async function getMessages(): Promise<{ ok: boolean; items: MessageView[] }> {
  try {
    await connectDB();
    const docs = await MessageModel.find().sort({ createdAt: -1 }).lean();
    const items = docs.map((d) => ({
      id: String((d as { _id: unknown })._id),
      name: d.name,
      email: d.email,
      subject: d.subject ?? "",
      body: d.body,
      read: Boolean(d.read),
      createdAt: d.createdAt ? new Date(d.createdAt).toLocaleString() : "",
    }));
    return { ok: true, items };
  } catch {
    return { ok: false, items: [] };
  }
}

export default async function MessagesAdmin() {
  const { ok, items } = await getMessages();

  return (
    <div>
      <PageHeader
        title="Messages"
        description="Contact-form submissions."
      />

      {!ok && (
        <div className="mb-4 rounded-xl border border-amber-400/30 bg-amber-400/10 p-3 text-xs text-amber-200">
          Could not connect to MongoDB.
        </div>
      )}

      {ok && items.length === 0 ? (
        <EmptyState>No messages yet.</EmptyState>
      ) : (
        <div className="space-y-3">
          {items.map((m) => (
            <div
              key={m.id}
              className={`rounded-2xl border p-5 ${
                m.read
                  ? "border-border bg-surface/40"
                  : "border-accent/40 bg-accent-soft"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    {!m.read && (
                      <span className="h-2 w-2 shrink-0 rounded-full bg-accent" />
                    )}
                    <p className="font-medium text-fg">{m.subject || "(no subject)"}</p>
                  </div>
                  <p className="mt-0.5 text-sm text-fg-muted">
                    {m.name} ·{" "}
                    <a
                      href={`mailto:${m.email}`}
                      className="text-accent hover:underline"
                    >
                      {m.email}
                    </a>
                  </p>
                </div>
                <span className="font-mono text-xs text-fg-muted">
                  {m.createdAt}
                </span>
              </div>

              <p className="mt-3 whitespace-pre-wrap text-sm text-fg">{m.body}</p>

              <div className="mt-4 flex items-center gap-2">
                <form action={toggleMessageRead}>
                  <input type="hidden" name="id" value={m.id} />
                  <input type="hidden" name="read" value={String(m.read)} />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs text-fg-muted transition-colors hover:border-accent hover:text-accent"
                  >
                    {m.read ? (
                      <>
                        <Mail className="h-3.5 w-3.5" /> Mark unread
                      </>
                    ) : (
                      <>
                        <MailOpen className="h-3.5 w-3.5" /> Mark read
                      </>
                    )}
                  </button>
                </form>
                <form action={deleteMessage}>
                  <input type="hidden" name="id" value={m.id} />
                  <DangerSubmit>Delete</DangerSubmit>
                </form>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
