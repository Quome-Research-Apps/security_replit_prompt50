import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Upload,
  FileText,
  Users,
  Building2,
  Target,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

export default function ImportPage() {
  const { toast } = useToast();
  const [contactsCsv, setContactsCsv] = useState("");
  const [companiesCsv, setCompaniesCsv] = useState("");
  const [leadsCsv, setLeadsCsv] = useState("");

  const importContactsMutation = useMutation({
    mutationFn: async (csvData: string) => {
      const res = await apiRequest("POST", "/api/import/contacts", { csv: csvData });
      return res.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/contacts"] });
      toast({
        title: "Contacts imported",
        description: `Successfully imported ${data.count} contacts`,
      });
      setContactsCsv("");
    },
    onError: () => {
      toast({ title: "Failed to import contacts", variant: "destructive" });
    },
  });

  const importCompaniesMutation = useMutation({
    mutationFn: async (csvData: string) => {
      const res = await apiRequest("POST", "/api/import/companies", { csv: csvData });
      return res.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/companies"] });
      toast({
        title: "Companies imported",
        description: `Successfully imported ${data.count} companies`,
      });
      setCompaniesCsv("");
    },
    onError: () => {
      toast({ title: "Failed to import companies", variant: "destructive" });
    },
  });

  const importLeadsMutation = useMutation({
    mutationFn: async (csvData: string) => {
      const res = await apiRequest("POST", "/api/import/leads", { csv: csvData });
      return res.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/leads"] });
      toast({
        title: "Leads imported",
        description: `Successfully imported ${data.count} leads`,
      });
      setLeadsCsv("");
    },
    onError: () => {
      toast({ title: "Failed to import leads", variant: "destructive" });
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" data-testid="text-import-title">Import Data</h1>
        <p className="text-muted-foreground">
          Import contacts, companies, and leads from CSV format
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-chart-3" />
            Import Guidelines
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
            <li>Use comma-separated values (CSV) format</li>
            <li>First row should contain column headers</li>
            <li>Required fields are marked with an asterisk (*)</li>
            <li>Text containing commas should be wrapped in quotes</li>
          </ul>
        </CardContent>
      </Card>

      <Tabs defaultValue="contacts">
        <TabsList className="grid grid-cols-3 w-full max-w-md">
          <TabsTrigger value="contacts" className="gap-2" data-testid="tab-import-contacts">
            <Users className="h-4 w-4" /> Contacts
          </TabsTrigger>
          <TabsTrigger value="companies" className="gap-2" data-testid="tab-import-companies">
            <Building2 className="h-4 w-4" /> Companies
          </TabsTrigger>
          <TabsTrigger value="leads" className="gap-2" data-testid="tab-import-leads">
            <Target className="h-4 w-4" /> Leads
          </TabsTrigger>
        </TabsList>

        <TabsContent value="contacts" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Import Contacts</CardTitle>
              <CardDescription>
                Paste your CSV data below. Required columns: firstName*, lastName*
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">firstName*</Badge>
                <Badge variant="secondary">lastName*</Badge>
                <Badge variant="outline">email</Badge>
                <Badge variant="outline">phone</Badge>
                <Badge variant="outline">title</Badge>
                <Badge variant="outline">notes</Badge>
              </div>
              <div className="bg-muted p-3 rounded-md text-sm font-mono">
                <p className="text-muted-foreground">Example:</p>
                <p>firstName,lastName,email,phone,title</p>
                <p>John,Doe,john@example.com,555-1234,CEO</p>
                <p>Jane,Smith,jane@example.com,555-5678,CTO</p>
              </div>
              <Textarea
                placeholder="Paste your CSV data here..."
                value={contactsCsv}
                onChange={(e) => setContactsCsv(e.target.value)}
                rows={8}
                className="font-mono text-sm"
                data-testid="textarea-contacts-csv"
              />
              <div className="flex justify-end">
                <Button
                  onClick={() => importContactsMutation.mutate(contactsCsv)}
                  disabled={!contactsCsv.trim() || importContactsMutation.isPending}
                  data-testid="button-import-contacts"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  {importContactsMutation.isPending ? "Importing..." : "Import Contacts"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="companies" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Import Companies</CardTitle>
              <CardDescription>
                Paste your CSV data below. Required columns: name*
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">name*</Badge>
                <Badge variant="outline">industry</Badge>
                <Badge variant="outline">website</Badge>
                <Badge variant="outline">phone</Badge>
                <Badge variant="outline">city</Badge>
                <Badge variant="outline">state</Badge>
                <Badge variant="outline">country</Badge>
                <Badge variant="outline">employeeCount</Badge>
              </div>
              <div className="bg-muted p-3 rounded-md text-sm font-mono">
                <p className="text-muted-foreground">Example:</p>
                <p>name,industry,website,city</p>
                <p>Acme Corp,Technology,https://acme.com,San Francisco</p>
                <p>TechStart Inc,Software,https://techstart.io,New York</p>
              </div>
              <Textarea
                placeholder="Paste your CSV data here..."
                value={companiesCsv}
                onChange={(e) => setCompaniesCsv(e.target.value)}
                rows={8}
                className="font-mono text-sm"
                data-testid="textarea-companies-csv"
              />
              <div className="flex justify-end">
                <Button
                  onClick={() => importCompaniesMutation.mutate(companiesCsv)}
                  disabled={!companiesCsv.trim() || importCompaniesMutation.isPending}
                  data-testid="button-import-companies"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  {importCompaniesMutation.isPending ? "Importing..." : "Import Companies"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="leads" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Import Leads</CardTitle>
              <CardDescription>
                Paste your CSV data below. Required columns: firstName*, lastName*
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">firstName*</Badge>
                <Badge variant="secondary">lastName*</Badge>
                <Badge variant="outline">email</Badge>
                <Badge variant="outline">phone</Badge>
                <Badge variant="outline">company</Badge>
                <Badge variant="outline">title</Badge>
                <Badge variant="outline">source</Badge>
                <Badge variant="outline">notes</Badge>
              </div>
              <div className="bg-muted p-3 rounded-md text-sm font-mono">
                <p className="text-muted-foreground">Example:</p>
                <p>firstName,lastName,email,company,source</p>
                <p>Alice,Johnson,alice@startup.com,Startup Inc,Website</p>
                <p>Bob,Williams,bob@enterprise.com,Enterprise Co,Referral</p>
              </div>
              <Textarea
                placeholder="Paste your CSV data here..."
                value={leadsCsv}
                onChange={(e) => setLeadsCsv(e.target.value)}
                rows={8}
                className="font-mono text-sm"
                data-testid="textarea-leads-csv"
              />
              <div className="flex justify-end">
                <Button
                  onClick={() => importLeadsMutation.mutate(leadsCsv)}
                  disabled={!leadsCsv.trim() || importLeadsMutation.isPending}
                  data-testid="button-import-leads"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  {importLeadsMutation.isPending ? "Importing..." : "Import Leads"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
