import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Download,
  Users,
  Building2,
  Target,
  Handshake,
  Activity,
  FileSpreadsheet,
} from "lucide-react";
import type { Contact, Company, Deal, Lead, Activity as ActivityType } from "@shared/schema";

export default function ExportPage() {
  const { data: contacts, isLoading: contactsLoading } = useQuery<Contact[]>({
    queryKey: ["/api/contacts"],
  });

  const { data: companies, isLoading: companiesLoading } = useQuery<Company[]>({
    queryKey: ["/api/companies"],
  });

  const { data: deals, isLoading: dealsLoading } = useQuery<Deal[]>({
    queryKey: ["/api/deals"],
  });

  const { data: leads, isLoading: leadsLoading } = useQuery<Lead[]>({
    queryKey: ["/api/leads"],
  });

  const { data: activities, isLoading: activitiesLoading } = useQuery<ActivityType[]>({
    queryKey: ["/api/activities"],
  });

  const downloadCsv = (data: any[], filename: string) => {
    if (!data || data.length === 0) return;

    const headers = Object.keys(data[0]).filter((key) => !key.includes("At") || key === "createdAt");
    const csvContent = [
      headers.join(","),
      ...data.map((row) =>
        headers
          .map((header) => {
            const value = row[header];
            if (value === null || value === undefined) return "";
            if (typeof value === "string" && value.includes(",")) {
              return `"${value}"`;
            }
            return value;
          })
          .join(",")
      ),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `${filename}_${new Date().toISOString().split("T")[0]}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exports = [
    {
      title: "Contacts",
      description: "Export all contact records including names, emails, phones, and associations",
      icon: Users,
      data: contacts,
      isLoading: contactsLoading,
      filename: "contacts",
      color: "bg-primary/10 text-primary",
    },
    {
      title: "Companies",
      description: "Export all company records including details and business information",
      icon: Building2,
      data: companies,
      isLoading: companiesLoading,
      filename: "companies",
      color: "bg-chart-2/10 text-chart-2",
    },
    {
      title: "Deals",
      description: "Export all deals with values, stages, and pipeline information",
      icon: Handshake,
      data: deals,
      isLoading: dealsLoading,
      filename: "deals",
      color: "bg-chart-3/10 text-chart-3",
    },
    {
      title: "Leads",
      description: "Export all leads including status and source information",
      icon: Target,
      data: leads,
      isLoading: leadsLoading,
      filename: "leads",
      color: "bg-chart-4/10 text-chart-4",
    },
    {
      title: "Activities",
      description: "Export all logged activities including calls, emails, and meetings",
      icon: Activity,
      data: activities,
      isLoading: activitiesLoading,
      filename: "activities",
      color: "bg-chart-5/10 text-chart-5",
    },
  ];

  const exportAllData = () => {
    if (contacts && contacts.length > 0) downloadCsv(contacts, "contacts");
    if (companies && companies.length > 0) downloadCsv(companies, "companies");
    if (deals && deals.length > 0) downloadCsv(deals, "deals");
    if (leads && leads.length > 0) downloadCsv(leads, "leads");
    if (activities && activities.length > 0) downloadCsv(activities, "activities");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold" data-testid="text-export-title">Export Data</h1>
          <p className="text-muted-foreground">
            Download your CRM data in CSV format
          </p>
        </div>
        <Button onClick={exportAllData} data-testid="button-export-all">
          <FileSpreadsheet className="h-4 w-4 mr-2" />
          Export All Data
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {exports.map((exp) => {
          const Icon = exp.icon;

          return (
            <Card key={exp.filename}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${exp.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  {exp.isLoading ? (
                    <Skeleton className="h-6 w-12" />
                  ) : (
                    <Badge variant="secondary">{exp.data?.length || 0} records</Badge>
                  )}
                </div>
                <CardTitle className="text-lg">{exp.title}</CardTitle>
                <CardDescription>{exp.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => exp.data && downloadCsv(exp.data, exp.filename)}
                  disabled={exp.isLoading || !exp.data || exp.data.length === 0}
                  data-testid={`button-export-${exp.filename}`}
                >
                  <Download className="h-4 w-4 mr-2" />
                  {exp.isLoading
                    ? "Loading..."
                    : !exp.data || exp.data.length === 0
                    ? "No Data"
                    : `Download ${exp.title}`}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Export Format</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
            <li>All exports are in CSV (Comma-Separated Values) format</li>
            <li>Files can be opened in Excel, Google Sheets, or any spreadsheet application</li>
            <li>Date/time fields are exported in ISO 8601 format</li>
            <li>Text containing commas is automatically wrapped in quotes</li>
            <li>Files are named with the current date for easy organization</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
