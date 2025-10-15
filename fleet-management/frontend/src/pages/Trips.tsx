import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Plus, Search, Filter, Calendar, MapPin } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function Trips() {
  const trips = [
    { id: "TRP-001", driver: "John Doe", truck: "ABC-123", route: "Lagos → Abuja", distance: 750, fuel: 125, cost: 82500, allowance: 37500, status: "completed", date: "2024-01-15" },
    { id: "TRP-002", driver: "Jane Smith", truck: "XYZ-789", route: "Kano → Port Harcourt", distance: 980, fuel: 160, cost: 105600, allowance: 49000, status: "completed", date: "2024-01-14" },
    { id: "TRP-003", driver: "Mike Johnson", truck: "DEF-456", route: "Ibadan → Kaduna", distance: 450, fuel: 72, cost: 47520, allowance: 22500, status: "in-progress", date: "2024-01-16" },
    { id: "TRP-004", driver: "Sarah Williams", truck: "GHI-012", route: "Enugu → Lagos", distance: 650, fuel: 108, cost: 71280, allowance: 32500, status: "completed", date: "2024-01-15" },
    { id: "TRP-005", driver: "David Brown", truck: "JKL-345", route: "Benin → Calabar", distance: 320, fuel: 52, cost: 34320, allowance: 16000, status: "scheduled", date: "2024-01-17" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-success text-success-foreground";
      case "in-progress": return "bg-info text-info-foreground";
      case "scheduled": return "bg-warning text-warning-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card sticky top-0 z-10">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-4">
            <SidebarTrigger />
            <div>
              <h1 className="text-2xl font-bold text-foreground">Trips</h1>
              <p className="text-sm text-muted-foreground">Track and manage all trips</p>
            </div>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            New Trip
          </Button>
        </div>
      </header>

      <div className="p-6 space-y-6">
        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Total Trips</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">156</div>
              <p className="text-xs text-muted-foreground mt-1">This month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Total Distance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">98,540 km</div>
              <p className="text-xs text-muted-foreground mt-1">All trips</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Fuel Consumed</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">16,423 L</div>
              <p className="text-xs text-muted-foreground mt-1">This month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Allowances Paid</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">₦4.9M</div>
              <p className="text-xs text-muted-foreground mt-1">This month</p>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filter */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search by trip ID, driver, truck, or route..." className="pl-10" />
              </div>
              <Button variant="outline" className="gap-2">
                <Calendar className="h-4 w-4" />
                Date Range
              </Button>
              <Button variant="outline" className="gap-2">
                <Filter className="h-4 w-4" />
                Filter
              </Button>
            </div>
          </CardHeader>
        </Card>

        {/* Trips Table */}
        <Card>
          <CardHeader>
            <CardTitle>All Trips</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Trip ID</TableHead>
                  <TableHead>Driver</TableHead>
                  <TableHead>Truck</TableHead>
                  <TableHead>Route</TableHead>
                  <TableHead>Distance</TableHead>
                  <TableHead>Fuel</TableHead>
                  <TableHead>Cost</TableHead>
                  <TableHead>Allowance</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {trips.map((trip) => (
                  <TableRow key={trip.id}>
                    <TableCell className="font-medium">{trip.id}</TableCell>
                    <TableCell>{trip.driver}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{trip.truck}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-3 w-3 text-muted-foreground" />
                        <span className="text-sm">{trip.route}</span>
                      </div>
                    </TableCell>
                    <TableCell>{trip.distance} km</TableCell>
                    <TableCell>{trip.fuel} L</TableCell>
                    <TableCell>₦{trip.cost.toLocaleString()}</TableCell>
                    <TableCell>₦{trip.allowance.toLocaleString()}</TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(trip.status)}>
                        {trip.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">View</Button>
                      <Button variant="ghost" size="sm">Edit</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
