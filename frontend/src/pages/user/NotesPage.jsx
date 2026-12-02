import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { PaginationControls } from "@/components/shared/PaginationControls";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { createNote, deleteNote, getMyNotes, updateNote } from "@/services/noteService";

export function NotesPage() {
  const [notes, setNotes] = useState([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [editingNote, setEditingNote] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  const [deletingNote, setDeletingNote] = useState(null);

  const loadNotes = async (targetPage = page, targetLimit = limit) => {
    setLoading(true);
    setError("");
    try {
      const res = await getMyNotes(targetPage, targetLimit);
      setNotes(res.data || []);
      setTotalPages(res.totalPages || 1);
      setTotalItems(res.totalItems || 0);
      setPage(res.currentPage || targetPage);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotes(1, limit);
  }, [limit]);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");
    try {
      await createNote({ title, content });
      setTitle("");
      setContent("");
      setSuccessMsg("Note created successfully.");
      loadNotes(1, limit);
    } catch (err) {
      setError(err.message);
    }
  };

  const openEdit = (note) => {
    setEditingNote(note);
    setEditTitle(note.title);
    setEditContent(note.content);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");
    try {
      await updateNote(editingNote._id, { title: editTitle, content: editContent });
      setEditingNote(null);
      setSuccessMsg("Note updated successfully.");
      loadNotes(page, limit);
    } catch (err) {
      setError(err.message);
    }
  };

  const confirmDelete = async () => {
    if (!deletingNote) return;
    setError("");
    setSuccessMsg("");
    try {
      await deleteNote(deletingNote._id);
      setDeletingNote(null);
      setSuccessMsg("Note deleted successfully.");
      loadNotes(page, limit);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-xl font-semibold">My Notes</h1>
        <div className="flex items-center gap-2 text-sm">
          <Label htmlFor="page-size">Per page:</Label>
          <select
            id="page-size"
            value={limit}
            onChange={(e) => setLimit(Number(e.target.value))}
            className="rounded-md border bg-background px-2 py-1 text-sm"
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
          </select>
        </div>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      {successMsg && (
        <Alert>
          <AlertDescription>{successMsg}</AlertDescription>
        </Alert>
      )}

      <Card className="shadow-none">
        <CardHeader>
          <CardTitle className="text-base">Create Note</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleCreate} className="space-y-3">
            <div className="space-y-1">
              <Label htmlFor="note-title">Title</Label>
              <Input
                id="note-title"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="note-content">Content</Label>
              <Textarea
                id="note-content"
                required
                rows={3}
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </div>
            <Button type="submit">Save Note</Button>
          </form>
        </CardContent>
      </Card>

      <div className="space-y-3">
        {loading ? (
          <p className="text-sm text-muted-foreground">Loading notes...</p>
        ) : notes.length === 0 ? (
          <p className="text-sm text-muted-foreground">No notes yet.</p>
        ) : (
          notes.map((note) => (
            <Card key={note._id} className="shadow-none">
              <CardContent className="flex flex-col gap-3 pt-6 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1">
                  <Link
                    to={`/dashboard/notes/${note._id}`}
                    className="font-medium hover:underline"
                  >
                    {note.title}
                  </Link>
                  <p className="line-clamp-2 whitespace-pre-wrap text-sm text-muted-foreground">
                    {note.content}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(note.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <Link to={`/dashboard/notes/${note._id}`}>
                    <Button variant="outline" size="sm">
                      View
                    </Button>
                  </Link>
                  <Button variant="outline" size="sm" onClick={() => openEdit(note)}>
                    Edit
                  </Button>
                  <Button variant="destructive" size="sm" onClick={() => setDeletingNote(note)}>
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}

        <PaginationControls
          currentPage={page}
          totalPages={totalPages}
          totalItems={totalItems}
          onPageChange={(p) => loadNotes(p, limit)}
        />
      </div>

      <Dialog open={!!editingNote} onOpenChange={(open) => !open && setEditingNote(null)}>
        <DialogContent className="shadow-none">
          <DialogHeader>
            <DialogTitle>Edit Note</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleUpdate} className="space-y-3">
            <div className="space-y-1">
              <Label htmlFor="edit-title">Title</Label>
              <Input
                id="edit-title"
                required
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="edit-content">Content</Label>
              <Textarea
                id="edit-content"
                required
                rows={4}
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setEditingNote(null)}>
                Cancel
              </Button>
              <Button type="submit">Update</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={!!deletingNote} onOpenChange={(open) => !open && setDeletingNote(null)}>
        <DialogContent className="shadow-none">
          <DialogHeader>
            <DialogTitle>Delete Note</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Are you sure you want to delete &quot;{deletingNote?.title}&quot;?
          </p>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setDeletingNote(null)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={confirmDelete}>
              Delete
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
