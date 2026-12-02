import { useEffect, useState } from "react";
import { PaginationControls } from "@/components/shared/PaginationControls";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  createAdminUser,
  deleteAdminUser,
  getAdminUserById,
  getAdminUsers,
  updateAdminUser,
} from "@/services/adminService";

export function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const [createOpen, setCreateOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [interestsInput, setInterestsInput] = useState("");

  const [viewingUser, setViewingUser] = useState(null);

  const [editingUser, setEditingUser] = useState(null);
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [editInterests, setEditInterests] = useState("");

  const [deletingUser, setDeletingUser] = useState(null);

  const loadUsers = async (targetPage = page) => {
    setLoading(true);
    setError("");
    try {
      const res = await getAdminUsers(targetPage, 10);
      setUsers(res.data || []);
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
    loadUsers(1);
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");
    const interests = interestsInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    try {
      await createAdminUser({ name, email, password, interests });
      setName("");
      setEmail("");
      setPassword("");
      setInterestsInput("");
      setCreateOpen(false);
      setSuccessMsg("User created successfully.");
      loadUsers(1);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleView = async (id) => {
    setError("");
    try {
      const res = await getAdminUserById(id);
      setViewingUser(res.user);
    } catch (err) {
      setError(err.message);
    }
  };

  const openEdit = (u) => {
    setEditingUser(u);
    setEditName(u.name);
    setEditEmail(u.email);
    setEditInterests((u.interests || []).join(", "));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMsg("");
    const interests = editInterests
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    try {
      await updateAdminUser(editingUser._id, {
        name: editName,
        email: editEmail,
        interests,
      });
      setEditingUser(null);
      setSuccessMsg("User updated successfully.");
      loadUsers(page);
    } catch (err) {
      setError(err.message);
    }
  };

  const confirmDelete = async () => {
    if (!deletingUser) return;
    setError("");
    setSuccessMsg("");
    try {
      await deleteAdminUser(deletingUser._id);
      setDeletingUser(null);
      setSuccessMsg("User deleted successfully.");
      loadUsers(page);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-xl font-semibold">Manage Users</h1>
        <Button size="sm" onClick={() => setCreateOpen(true)}>
          Add User
        </Button>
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
        <CardContent className="pt-6">
          {loading ? (
            <p className="text-sm text-muted-foreground">Loading users...</p>
          ) : users.length === 0 ? (
            <p className="text-sm text-muted-foreground">No users found.</p>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Interests</TableHead>
                    <TableHead>Created At</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((u) => (
                    <TableRow key={u._id}>
                      <TableCell className="font-medium">{u.name}</TableCell>
                      <TableCell>{u.email}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">{u.role}</Badge>
                      </TableCell>
                      <TableCell>{(u.interests || []).join(", ")}</TableCell>
                      <TableCell>{new Date(u.createdAt).toLocaleDateString()}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="outline" size="sm" onClick={() => handleView(u._id)}>
                            View
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => openEdit(u)}>
                            Edit
                          </Button>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => setDeletingUser(u)}
                          >
                            Delete
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
          <PaginationControls
            currentPage={page}
            totalPages={totalPages}
            totalItems={totalItems}
            onPageChange={(p) => loadUsers(p)}
          />
        </CardContent>
      </Card>

      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent className="shadow-none">
          <DialogHeader>
            <DialogTitle>Create User</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleCreate} className="space-y-3">
            <div className="space-y-1">
              <Label htmlFor="u-name">Name</Label>
              <Input id="u-name" required value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="space-y-1">
              <Label htmlFor="u-email">Email</Label>
              <Input
                id="u-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="u-pass">Password</Label>
              <Input
                id="u-pass"
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="u-int">Interests (comma separated)</Label>
              <Input
                id="u-int"
                placeholder="chess, coding"
                required
                value={interestsInput}
                onChange={(e) => setInterestsInput(e.target.value)}
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setCreateOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Create</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={!!viewingUser} onOpenChange={(open) => !open && setViewingUser(null)}>
        <DialogContent className="shadow-none">
          <DialogHeader>
            <DialogTitle>User Details</DialogTitle>
          </DialogHeader>
          {viewingUser && (
            <div className="space-y-2 text-sm">
              <p>
                <span className="font-medium">Name:</span> {viewingUser.name}
              </p>
              <p>
                <span className="font-medium">Email:</span> {viewingUser.email}
              </p>
              <p>
                <span className="font-medium">Role:</span> {viewingUser.role}
              </p>
              <p>
                <span className="font-medium">Interests:</span>{" "}
                {(viewingUser.interests || []).join(", ")}
              </p>
              <p>
                <span className="font-medium">Created At:</span>{" "}
                {new Date(viewingUser.createdAt).toLocaleString()}
              </p>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={!!editingUser} onOpenChange={(open) => !open && setEditingUser(null)}>
        <DialogContent className="shadow-none">
          <DialogHeader>
            <DialogTitle>Edit User</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleUpdate} className="space-y-3">
            <div className="space-y-1">
              <Label htmlFor="eu-name">Name</Label>
              <Input
                id="eu-name"
                required
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="eu-email">Email</Label>
              <Input
                id="eu-email"
                type="email"
                required
                value={editEmail}
                onChange={(e) => setEditEmail(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="eu-int">Interests (comma separated)</Label>
              <Input
                id="eu-int"
                required
                value={editInterests}
                onChange={(e) => setEditInterests(e.target.value)}
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setEditingUser(null)}>
                Cancel
              </Button>
              <Button type="submit">Update</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={!!deletingUser} onOpenChange={(open) => !open && setDeletingUser(null)}>
        <DialogContent className="shadow-none">
          <DialogHeader>
            <DialogTitle>Delete User</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Are you sure you want to delete &quot;{deletingUser?.name}&quot; ({deletingUser?.email})?
          </p>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setDeletingUser(null)}>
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
