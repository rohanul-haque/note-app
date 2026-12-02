import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getNoteById } from "@/services/noteService";

export function NoteDetailPage() {
  const { id } = useParams();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await getNoteById(id);
        setNote(res.note);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Note Details</h1>
        <Link to="/dashboard/notes">
          <Button variant="outline" size="sm">
            Back to My Notes
          </Button>
        </Link>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {loading ? (
        <p className="text-sm text-muted-foreground">Loading note...</p>
      ) : note ? (
        <Card className="shadow-none">
          <CardHeader>
            <CardTitle>{note.title}</CardTitle>
            <p className="text-xs text-muted-foreground">
              Created: {new Date(note.createdAt).toLocaleString()}
            </p>
          </CardHeader>
          <CardContent>
            <p className="whitespace-pre-wrap text-sm">{note.content}</p>
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
