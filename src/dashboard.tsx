import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import {BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,PieChart, Pie, Cell, LineChart, Line} from 'recharts';

interface User {
  id: number;
  name: string;
  email: string;
  address: { city: string; street: string };
  company: { name: string };
  phone: string;
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

function Dashboard() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users');
        const data = await res.json();
        setUsers(data);
        setTimeout(() => setLoading(false), );
      } catch {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const totalUsers = users.length;
  const totalCities = new Set(users.map(u => u.address.city)).size;
  const totalStreets = new Set(users.map(u => u.address.street)).size;
  const totalEmails = new Set(users.map(u => u.email)).size;

const cityData: { name: string; users: number }[] = users.reduce(
  (acc, u) => {
    const city = u.address.city;
    const existing = acc.find(item => item.name === city);
    if (existing) {
      existing.users += 1;
    } else {
      acc.push({ name: city, users: 1 });
    }
    return acc;
  },
  [] as { name: string; users: number }[]
);

const companyData: { name: string; count: number }[] = users.reduce(
  (acc, u) => {
    const company = u.company.name;
    const existing = acc.find(item => item.name === company);
    if (existing) {
      existing.count += 1;
    } else {
      acc.push({ name: company, count: 1 });
    }
    return acc;
  },
  [] as { name: string; count: number }[]
);


  const growthData = Array.from({ length: 12 }, (_, i) => ({
    name: `Month ${i + 1}`,
    users: Math.floor(Math.random() * 10) + i * 2,
  }));

  const stats = [
    { title: "Total Users", value: totalUsers },
    { title: "Total Cities", value: totalCities },
    { title: "Total Streets", value: totalStreets },
    { title: "Total Emails", value: totalEmails }
  ];

  return (
    <div className="min-h-screen bg-slate-100 p-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">User Dashboard</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((s, i) => (
            <Card key={i}>
              <CardHeader>
                <CardTitle>{s.title}</CardTitle>
              </CardHeader>
              <CardContent>
                {loading ? <Skeleton className="h-7 w-16" /> : <div className="text-xl font-bold">{s.value}</div>}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader><CardTitle>Users by City</CardTitle></CardHeader>
            <CardContent>
              {loading ? <Skeleton className="h-64 w-full" /> : (
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={cityData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" /><YAxis /><Tooltip /><Legend />
                      <Bar dataKey="users" fill="#8884d8" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Users by Company</CardTitle></CardHeader>
            <CardContent>
              {loading ? <Skeleton className="h-64 w-full" /> : (
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
  <Pie data={companyData} cx="50%" cy="50%" outerRadius={80} dataKey="count"
    label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}>
    {companyData.map((_, i) => (
      <Cell key={i} fill={COLORS[i % COLORS.length]} />
    ))}
  </Pie>
</PieChart>
                  </ResponsiveContainer>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <Card className="mb-8">
          <CardHeader><CardTitle>User Growth Simulation</CardTitle></CardHeader>
          <CardContent>
            {loading ? <Skeleton className="h-64 w-full" /> : (
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={growthData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" /><YAxis /><Tooltip /><Legend />
                    <Line type="monotone" dataKey="users" stroke="#8884d8" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>User Details</CardTitle></CardHeader>
          <CardContent className="p-0">
            {loading ? (
              <div className="p-6 space-y-4">
                {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>City</TableHead>
                      <TableHead>Company</TableHead>
                      <TableHead>Phone</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users.map(u => (
                      <TableRow key={u.id}>
                        <TableCell>{u.name}</TableCell>
                        <TableCell>{u.email}</TableCell>
                        <TableCell>{u.address.city}</TableCell>
                        <TableCell>{u.company.name}</TableCell>
                        <TableCell>{u.phone}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default Dashboard;
