import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Download, FileText, BarChart3, PieChart, TrendingUp, Calendar } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Reports() {
  const reportTypes = [
    { title: "Fuel Consumption Report", description: "Analyze fuel usage and costs across fleet", icon: TrendingUp, color: "text-primary" },
    { title: "Driver Performance", description: "Evaluate driver efficiency and ratings", icon: BarChart3, color: "text-secondary" },
    { title: "Maintenance Summary", description: "Track maintenance costs and frequency", icon: FileText, color: "text-warning" },
    { title: "Expense Analysis", description: "Breakdown of all operational costs", icon: PieChart, color: "text-info" },
  ];

  const summaryData = [
    { label: "Total Distance (This Month)", value: "98,540 km", change: "+12%" },
    { label: "Total Fuel Cost", value: "₦8.2M", change: "+8%" },
    { label: "Maintenance Expenses", value: "₦2.8M", change: "-5%" },
    { label: "Driver Allowances", value: "₦4.9M", change: "+10%" },
    { label: "Total Operating Cost", value: "₦15.9M", change: "+7%" },
    { label: "Cost Per Kilometer", value: "₦161.5", change: "-2%" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card sticky top-0 z-10">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-4">
            <SidebarTrigger />
            <div>
              <h1 className="text-2xl font-bold text-foreground">Reports & Analytics</h1>
              <p className="text-sm text-muted-foreground">Generate insights and download reports</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
              <Calendar className="h-4 w-4" />
              Date Range
            </Button>
            <Button className="gap-2">
              <Download className="h-4 w-4" />
              Export All
            </Button>
          </div>
        </div>
      </header>

      <div className="p-6 space-y-6">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="fuel">Fuel Analysis</TabsTrigger>
            <TabsTrigger value="drivers">Driver Performance</TabsTrigger>
            <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
            <TabsTrigger value="expenses">Expenses</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Summary Cards */}
            <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6">
              {summaryData.map((item, index) => (
                <Card key={index}>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-xs font-medium text-muted-foreground">
                      {item.label}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{item.value}</div>
                    <p className={`text-xs mt-1 ${item.change.startsWith('+') ? 'text-success' : item.change.startsWith('-') ? 'text-destructive' : 'text-muted-foreground'}`}>
                      {item.change} from last month
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Report Types */}
            <div className="grid gap-4 md:grid-cols-2">
              {reportTypes.map((report, index) => (
                <Card key={index} className="hover:border-primary transition-colors cursor-pointer">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-muted">
                          <report.icon className={`h-6 w-6 ${report.color}`} />
                        </div>
                        <div>
                          <CardTitle className="text-base">{report.title}</CardTitle>
                          <p className="text-sm text-muted-foreground mt-1">{report.description}</p>
                        </div>
                      </div>
                      <Button size="sm" variant="outline" className="gap-2">
                        <Download className="h-3 w-3" />
                        Export
                      </Button>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>

            {/* Charts Placeholder */}
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Monthly Expense Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px] flex items-center justify-center border-2 border-dashed border-muted rounded-lg">
                    <div className="text-center space-y-2">
                      <TrendingUp className="h-12 w-12 text-muted-foreground mx-auto" />
                      <p className="text-muted-foreground">Line Chart</p>
                      <p className="text-xs text-muted-foreground">Fuel, Maintenance, Allowances over time</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Cost Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px] flex items-center justify-center border-2 border-dashed border-muted rounded-lg">
                    <div className="text-center space-y-2">
                      <PieChart className="h-12 w-12 text-muted-foreground mx-auto" />
                      <p className="text-muted-foreground">Pie Chart</p>
                      <p className="text-xs text-muted-foreground">Breakdown: Fuel, Maintenance, Allowances</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="fuel" className="space-y-6">
            <Card>
              <CardContent className="pt-6">
                <div className="h-[400px] flex items-center justify-center border-2 border-dashed border-muted rounded-lg">
                  <div className="text-center space-y-2">
                    <BarChart3 className="h-16 w-16 text-muted-foreground mx-auto" />
                    <p className="text-lg font-medium">Fuel Analysis Dashboard</p>
                    <p className="text-sm text-muted-foreground">Detailed fuel consumption, efficiency, and cost analysis</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="drivers" className="space-y-6">
            <Card>
              <CardContent className="pt-6">
                <div className="h-[400px] flex items-center justify-center border-2 border-dashed border-muted rounded-lg">
                  <div className="text-center space-y-2">
                    <BarChart3 className="h-16 w-16 text-muted-foreground mx-auto" />
                    <p className="text-lg font-medium">Driver Performance Dashboard</p>
                    <p className="text-sm text-muted-foreground">Rankings, efficiency metrics, and allowance summaries</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="maintenance" className="space-y-6">
            <Card>
              <CardContent className="pt-6">
                <div className="h-[400px] flex items-center justify-center border-2 border-dashed border-muted rounded-lg">
                  <div className="text-center space-y-2">
                    <BarChart3 className="h-16 w-16 text-muted-foreground mx-auto" />
                    <p className="text-lg font-medium">Maintenance Analytics</p>
                    <p className="text-sm text-muted-foreground">Cost trends, frequency analysis, and truck-wise breakdown</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="expenses" className="space-y-6">
            <Card>
              <CardContent className="pt-6">
                <div className="h-[400px] flex items-center justify-center border-2 border-dashed border-muted rounded-lg">
                  <div className="text-center space-y-2">
                    <PieChart className="h-16 w-16 text-muted-foreground mx-auto" />
                    <p className="text-lg font-medium">Comprehensive Expense Report</p>
                    <p className="text-sm text-muted-foreground">All operational costs with detailed breakdowns</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
