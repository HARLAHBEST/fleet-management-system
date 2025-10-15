import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Truck, Users, Route, DollarSign, TrendingUp, AlertTriangle } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";

export default function Dashboard() {
  const stats = [
    {
      title: "Active Trucks",
      value: "24",
      change: "+2 this month",
      icon: Truck,
      color: "text-primary",
    },
    {
      title: "Total Drivers",
      value: "32",
      change: "+4 this month",
      icon: Users,
      color: "text-secondary",
    },
    {
      title: "Trips This Month",
      value: "156",
      change: "+12% from last month",
      icon: Route,
      color: "text-info",
    },
    {
      title: "Total Expenses",
      value: "₦2.4M",
      change: "+8% from last month",
      icon: DollarSign,
      color: "text-warning",
    },
  ];

  const recentActivity = [
    { type: "trip", message: "Trip TRP-001 completed by John Doe", time: "2 hours ago" },
    { type: "maintenance", message: "Truck ABC-123 maintenance scheduled", time: "4 hours ago" },
    { type: "fuel", message: "Fuel topped up for XYZ-456", time: "6 hours ago" },
    { type: "alert", message: "Truck DEF-789 requires service soon", time: "1 day ago" },
  ];

  const topPerformers = [
    { name: "John Doe", trips: 28, distance: "4,200 km", rating: 4.8 },
    { name: "Jane Smith", trips: 25, distance: "3,850 km", rating: 4.9 },
    { name: "Mike Johnson", trips: 22, distance: "3,600 km", rating: 4.7 },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-10">
        <div className="flex items-center gap-4 p-4">
          <SidebarTrigger />
          <div>
            <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
            <p className="text-sm text-muted-foreground">Welcome back! Here's your fleet overview</p>
          </div>
        </div>
      </header>

      <div className="p-6 space-y-6">
        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          {/* Main Chart */}
          <Card className="col-span-4">
            <CardHeader>
              <CardTitle>Monthly Overview</CardTitle>
            </CardHeader>
            <CardContent className="pl-2">
              <div className="h-[300px] flex items-center justify-center border-2 border-dashed border-muted rounded-lg">
                <div className="text-center space-y-2">
                  <TrendingUp className="h-12 w-12 text-muted-foreground mx-auto" />
                  <p className="text-muted-foreground">Chart: Distance, Fuel, Expenses</p>
                  <p className="text-xs text-muted-foreground">Will show trends over time</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card className="col-span-3">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className={`w-2 h-2 rounded-full mt-2 ${
                      activity.type === "alert" ? "bg-destructive" :
                      activity.type === "maintenance" ? "bg-warning" :
                      activity.type === "fuel" ? "bg-info" : "bg-success"
                    }`} />
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium leading-none">{activity.message}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bottom Section */}
        <div className="grid gap-4 md:grid-cols-2">
          {/* Top Performers */}
          <Card>
            <CardHeader>
              <CardTitle>Top Performing Drivers</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topPerformers.map((driver, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <p className="text-sm font-medium">{driver.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {driver.trips} trips • {driver.distance}
                        </p>
                      </div>
                    </div>
                    <div className="text-sm font-medium">⭐ {driver.rating}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Alerts & Warnings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-warning" />
                Alerts & Maintenance Due
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-3 rounded-lg bg-destructive/10 border border-destructive/20">
                  <AlertTriangle className="h-5 w-5 text-destructive mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Truck ABC-123</p>
                    <p className="text-xs text-muted-foreground">Urgent: Engine check required</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-lg bg-warning/10 border border-warning/20">
                  <AlertTriangle className="h-5 w-5 text-warning mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Truck XYZ-789</p>
                    <p className="text-xs text-muted-foreground">Service due in 500 km</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-lg bg-info/10 border border-info/20">
                  <AlertTriangle className="h-5 w-5 text-info mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Truck DEF-456</p>
                    <p className="text-xs text-muted-foreground">Tire replacement recommended</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
