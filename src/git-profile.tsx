import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

function GithubProfileViewer() {
  const [username, setUsername] = useState("");
  const [userData, setUserData] = useState<any>(null);
  const [repos, setRepos] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchUser = async () => {
    if (!username.trim()) return;
    setLoading(true); setError("");
    try {
      const user = await fetch(`https://api.github.com/users/${username}`).then(r => {
        if (!r.ok) throw new Error("User not found");
        return r.json();
      });
      const repos = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=10`).then(r => r.json());
      setUserData(user); setRepos(repos);
    } catch (e:any) {
      setError(e.message); setUserData(null); setRepos([]);
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen p-6 bg-slate-100">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-center">GitHub Profile Viewer</h1>
        <Card className="mb-8">
          <CardContent className="pt-6 flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
              <Input
                placeholder="Enter GitHub username..."
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && searchUser()}
                className="pl-10 h-12"/>
            </div>
            <Button onClick={searchUser} disabled={loading} className="h-12 px-6">
              {loading ? "Searching..." : "Search"}
            </Button>
          </CardContent>
        </Card>

        {error && <div className="mb-6 p-4 bg-red-100 text-red-700 rounded">Error: {error}</div>}

        {userData && !loading && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6 flex flex-col items-center">
                <img src={userData.avatar_url} alt={userData.login} className="h-40 w-40 rounded-full mb-4" />
                <h2 className="text-2xl font-bold">{userData.name || userData.login}</h2>
                <p>@{userData.login}</p>
              </CardContent>
            </Card>
            <Card className="lg:col-span-2">
              <CardHeader><CardTitle>Repositories</CardTitle></CardHeader>
              <CardContent>
                {repos.length === 0 ? (
                  <p className="text-center py-8">No public repositories found.</p>
                ) : (
                  repos.map((repo) => (
                    <div key={repo.id} className="p-4 border rounded">
                      <a href={repo.html_url} target="_blank" rel="noreferrer" className="font-semibold hover:text-blue-600">{repo.name}</a>
                      {repo.language && <p className="text-sm">{repo.language}</p>}
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}

export default GithubProfileViewer;
