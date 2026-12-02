import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { PaginationControls } from "@/components/shared/PaginationControls";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/contexts/AuthContext";
import { createPost, getAllPosts } from "@/services/postService";

export function PostsPage() {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const loadPosts = async (targetPage = page) => {
    setLoading(true);
    setError("");
    try {
      const res = await getAllPosts(targetPage, 10);
      setPosts(res.data || []);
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
    loadPosts(1);
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");
    try {
      await createPost({ title, content });
      setTitle("");
      setContent("");
      setSuccessMsg("Post published successfully.");
      loadPosts(1);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div className="border-b pb-4">
        <h1 className="text-2xl font-semibold tracking-tight">Community Posts</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Read public posts from the community or sign in to publish your own.
        </p>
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

      {user && (
        <Card className="shadow-none">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Write a Post</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCreate} className="space-y-3">
              <div className="space-y-1">
                <Label htmlFor="post-title">Title</Label>
                <Input
                  id="post-title"
                  placeholder="Enter a clear title..."
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="post-content">Content</Label>
                <Textarea
                  id="post-content"
                  placeholder="Share your thoughts..."
                  required
                  rows={4}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                />
              </div>
              <Button type="submit">Publish Post</Button>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="space-y-4">
        {loading ? (
          <p className="text-sm text-muted-foreground">Loading posts...</p>
        ) : posts.length === 0 ? (
          <Card className="shadow-none">
            <CardContent className="py-10 text-center text-sm text-muted-foreground">
              No posts published yet.
            </CardContent>
          </Card>
        ) : (
          posts.map((post) => (
            <Card key={post._id} className="shadow-none">
              <CardHeader className="pb-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                  {post.user ? (
                    <Link
                      to={`/users/${post.user._id}/posts`}
                      className="flex items-center gap-1.5 font-medium text-foreground hover:underline"
                    >
                      <span>{post.user.name}</span>
                      <Badge variant="outline" className="font-normal">
                        Author
                      </Badge>
                    </Link>
                  ) : (
                    <span>Anonymous</span>
                  )}
                  <time>{new Date(post.createdAt).toLocaleDateString()}</time>
                </div>
                <CardTitle className="pt-1 text-lg">{post.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
                  {post.content}
                </p>
              </CardContent>
            </Card>
          ))
        )}

        <PaginationControls
          currentPage={page}
          totalPages={totalPages}
          totalItems={totalItems}
          onPageChange={(p) => loadPosts(p)}
        />
      </div>
    </div>
  );
}
