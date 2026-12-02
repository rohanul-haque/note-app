import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAdminNoteById } from "@/services/adminService";

export function AdminNoteDetailPage() {
  const { id } = useParams();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await getAdminNoteById(id);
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
        <h1 className="text-xl font-semibold">Admin: Note Details</h1>
        <Link to="/admin/notes">
          <Button variant="outline" size="sm">
            Back to All Notes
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
            <div className="flex flex-wrap items-center justify-between gap-2">
              <CardTitle>{note.title}</CardTitle>
              {note.user && (
                <Badge variant="outline">
                  {note.user.name} ({note.user.email})
                </Badge>
              )}
            </div>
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
