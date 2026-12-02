import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getUserPosts } from "@/services/postService";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
k
export function UserPostsPage() {
  const { id } = useParams();
  const [userData, setUserData] = useState(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadUserPosts = async (targetPage = page) => {
    setLoading(true);
    setError("");
    try {
      const res = await getUserPosts(id, targetPage, 10);
      setUserData(res.data);
      setPage(res.currentPage || targetPage);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUserPosts(1);
  }, [id]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">User Posts</h1>
        <Link to="/posts">
          <Button variant="outline" size="sm">
            Back to All Posts
          </Button>
        </Link>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {loading ? (
        <p className="text-sm text-muted-foreground">Loading...</p>
      ) : userData ? (
        <>
          <Card className="shadow-none">
            <CardHeader>
              <CardTitle className="text-base">{userData.name}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <span>{userData.email}</span>
              {(userData.interests || []).map((i) => (
                <Badge key={i} variant="secondary">
                  {i}
                </Badge>
              ))}
            </CardContent>
          </Card>

          <div className="space-y-3">
            {!userData.posts || userData.posts.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No posts for this user.
              </p>
            ) : (
              userData.posts.map((post) => (
                <Card key={post._id} className="shadow-none">
                  <CardContent className="space-y-1 pt-6">
                    <h2 className="font-medium">{post.title}</h2>
                    <p className="whitespace-pre-wrap text-sm text-muted-foreground">
                      {post.content}
                    </p>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </>
      ) : null}
    </div>
  );
}
