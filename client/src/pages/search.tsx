import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Search as SearchIcon,
  Users,
  Building2,
  Handshake,
  Target,
  Activity,
} from "lucide-react";
import { Link } from "wouter";
import type { Contact, Company, Deal, Lead, Activity as ActivityType } from "@shared/schema";

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");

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

  const isLoading = contactsLoading || companiesLoading || dealsLoading || leadsLoading || activitiesLoading;

  const query = searchQuery.toLowerCase().trim();

  const filteredContacts = query
    ? contacts?.filter(
        (c) =>
          c.firstName.toLowerCase().includes(query) ||
          c.lastName.toLowerCase().includes(query) ||
          c.email?.toLowerCase().includes(query) ||
          c.title?.toLowerCase().includes(query)
      )
    : [];

  const filteredCompanies = query
    ? companies?.filter(
        (c) =>
          c.name.toLowerCase().includes(query) ||
          c.industry?.toLowerCase().includes(query) ||
          c.city?.toLowerCase().includes(query)
      )
    : [];

  const filteredDeals = query
    ? deals?.filter(
        (d) =>
          d.name.toLowerCase().includes(query) ||
          d.description?.toLowerCase().includes(query)
      )
    : [];

  const filteredLeads = query
    ? leads?.filter(
        (l) =>
          l.firstName.toLowerCase().includes(query) ||
          l.lastName.toLowerCase().includes(query) ||
          l.email?.toLowerCase().includes(query) ||
          l.company?.toLowerCase().includes(query)
      )
    : [];

  const filteredActivities = query
    ? activities?.filter(
        (a) =>
          a.subject.toLowerCase().includes(query) ||
          a.description?.toLowerCase().includes(query)
      )
    : [];

  const totalResults =
    (filteredContacts?.length || 0) +
    (filteredCompanies?.length || 0) +
    (filteredDeals?.length || 0) +
    (filteredLeads?.length || 0) +
    (filteredActivities?.length || 0);

  const getCompanyName = (companyId: string | null) => {
    if (!companyId) return null;
    return companies?.find((c) => c.id === companyId)?.name;
  };

  const formatCurrency = (value: string | number) => {
    const num = typeof value === "string" ? parseFloat(value) : value;
    if (num >= 1000000) return `$${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `$${(num / 1000).toFixed(1)}K`;
    return `$${num.toFixed(0)}`;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" data-testid="text-search-title">Search</h1>
        <p className="text-muted-foreground">Find contacts, companies, deals, and more</p>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search across all records..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 text-lg h-12"
              autoFocus
              data-testid="input-global-search"
            />
          </div>
        </CardContent>
      </Card>

      {query && (
        <div className="text-sm text-muted-foreground">
          Found {totalResults} result{totalResults !== 1 ? "s" : ""} for "{searchQuery}"
        </div>
      )}

      {query && (
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="all" data-testid="tab-all">
              All ({totalResults})
            </TabsTrigger>
            <TabsTrigger value="contacts" data-testid="tab-contacts">
              Contacts ({filteredContacts?.length || 0})
            </TabsTrigger>
            <TabsTrigger value="companies" data-testid="tab-companies">
              Companies ({filteredCompanies?.length || 0})
            </TabsTrigger>
            <TabsTrigger value="deals" data-testid="tab-deals">
              Deals ({filteredDeals?.length || 0})
            </TabsTrigger>
            <TabsTrigger value="leads" data-testid="tab-leads">
              Leads ({filteredLeads?.length || 0})
            </TabsTrigger>
          </TabsList>

          <div className="mt-4 space-y-4">
            {isLoading ? (
              <div className="space-y-3">
                {[...Array(3)].map((_, i) => (
                  <Card key={i}>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <Skeleton className="h-10 w-10 rounded-full" />
                        <div className="flex-1">
                          <Skeleton className="h-4 w-32 mb-1" />
                          <Skeleton className="h-3 w-24" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <>
                <TabsContent value="all" className="space-y-4 mt-0">
                  {(filteredContacts || []).length > 0 && (
                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground mb-2 flex items-center gap-2">
                        <Users className="h-4 w-4" /> Contacts
                      </h3>
                      {filteredContacts?.slice(0, 3).map((contact) => (
                        <Card key={contact.id} className="mb-2 hover-elevate">
                          <CardContent className="p-4">
                            <Link href="/contacts">
                              <div className="flex items-center gap-3 cursor-pointer">
                                <Avatar>
                                  <AvatarFallback className="bg-primary/10 text-primary text-sm">
                                    {contact.firstName.charAt(0)}{contact.lastName.charAt(0)}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <div className="font-medium">
                                    {contact.firstName} {contact.lastName}
                                  </div>
                                  <div className="text-sm text-muted-foreground">
                                    {contact.email} {contact.title && `• ${contact.title}`}
                                  </div>
                                </div>
                              </div>
                            </Link>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}

                  {(filteredCompanies || []).length > 0 && (
                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground mb-2 flex items-center gap-2">
                        <Building2 className="h-4 w-4" /> Companies
                      </h3>
                      {filteredCompanies?.slice(0, 3).map((company) => (
                        <Card key={company.id} className="mb-2 hover-elevate">
                          <CardContent className="p-4">
                            <Link href="/companies">
                              <div className="flex items-center gap-3 cursor-pointer">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                  <Building2 className="h-5 w-5" />
                                </div>
                                <div>
                                  <div className="font-medium">{company.name}</div>
                                  <div className="text-sm text-muted-foreground">
                                    {company.industry} {company.city && `• ${company.city}`}
                                  </div>
                                </div>
                              </div>
                            </Link>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}

                  {(filteredDeals || []).length > 0 && (
                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground mb-2 flex items-center gap-2">
                        <Handshake className="h-4 w-4" /> Deals
                      </h3>
                      {filteredDeals?.slice(0, 3).map((deal) => (
                        <Card key={deal.id} className="mb-2 hover-elevate">
                          <CardContent className="p-4">
                            <Link href="/deals">
                              <div className="flex items-center justify-between cursor-pointer">
                                <div className="flex items-center gap-3">
                                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-chart-2/10 text-chart-2">
                                    <Handshake className="h-5 w-5" />
                                  </div>
                                  <div>
                                    <div className="font-medium">{deal.name}</div>
                                    <div className="text-sm text-muted-foreground">
                                      {getCompanyName(deal.companyId)} • {deal.stage}
                                    </div>
                                  </div>
                                </div>
                                <Badge variant="secondary">{formatCurrency(deal.value)}</Badge>
                              </div>
                            </Link>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}

                  {(filteredLeads || []).length > 0 && (
                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground mb-2 flex items-center gap-2">
                        <Target className="h-4 w-4" /> Leads
                      </h3>
                      {filteredLeads?.slice(0, 3).map((lead) => (
                        <Card key={lead.id} className="mb-2 hover-elevate">
                          <CardContent className="p-4">
                            <Link href="/leads">
                              <div className="flex items-center gap-3 cursor-pointer">
                                <Avatar>
                                  <AvatarFallback className="bg-chart-3/20 text-chart-3 text-sm">
                                    {lead.firstName.charAt(0)}{lead.lastName.charAt(0)}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <div className="font-medium">
                                    {lead.firstName} {lead.lastName}
                                  </div>
                                  <div className="text-sm text-muted-foreground">
                                    {lead.company} • {lead.status}
                                  </div>
                                </div>
                              </div>
                            </Link>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}

                  {totalResults === 0 && (
                    <Card className="p-12">
                      <div className="text-center">
                        <SearchIcon className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                        <h3 className="text-lg font-medium mb-2">No results found</h3>
                        <p className="text-muted-foreground">
                          Try different keywords or check your spelling
                        </p>
                      </div>
                    </Card>
                  )}
                </TabsContent>

                <TabsContent value="contacts" className="space-y-2 mt-0">
                  {filteredContacts?.map((contact) => (
                    <Card key={contact.id} className="hover-elevate">
                      <CardContent className="p-4">
                        <Link href="/contacts">
                          <div className="flex items-center gap-3 cursor-pointer">
                            <Avatar>
                              <AvatarFallback className="bg-primary/10 text-primary text-sm">
                                {contact.firstName.charAt(0)}{contact.lastName.charAt(0)}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <div className="font-medium">
                                {contact.firstName} {contact.lastName}
                              </div>
                              <div className="text-sm text-muted-foreground">
                                {contact.email} {contact.title && `• ${contact.title}`}
                              </div>
                            </div>
                            {contact.companyId && (
                              <Badge variant="outline">{getCompanyName(contact.companyId)}</Badge>
                            )}
                          </div>
                        </Link>
                      </CardContent>
                    </Card>
                  ))}
                </TabsContent>

                <TabsContent value="companies" className="space-y-2 mt-0">
                  {filteredCompanies?.map((company) => (
                    <Card key={company.id} className="hover-elevate">
                      <CardContent className="p-4">
                        <Link href="/companies">
                          <div className="flex items-center gap-3 cursor-pointer">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                              <Building2 className="h-5 w-5" />
                            </div>
                            <div className="flex-1">
                              <div className="font-medium">{company.name}</div>
                              <div className="text-sm text-muted-foreground">
                                {company.industry} {company.city && `• ${company.city}`}
                              </div>
                            </div>
                            {company.industry && (
                              <Badge variant="secondary">{company.industry}</Badge>
                            )}
                          </div>
                        </Link>
                      </CardContent>
                    </Card>
                  ))}
                </TabsContent>

                <TabsContent value="deals" className="space-y-2 mt-0">
                  {filteredDeals?.map((deal) => (
                    <Card key={deal.id} className="hover-elevate">
                      <CardContent className="p-4">
                        <Link href="/deals">
                          <div className="flex items-center justify-between cursor-pointer">
                            <div className="flex items-center gap-3">
                              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-chart-2/10 text-chart-2">
                                <Handshake className="h-5 w-5" />
                              </div>
                              <div>
                                <div className="font-medium">{deal.name}</div>
                                <div className="text-sm text-muted-foreground">
                                  {getCompanyName(deal.companyId)} • {deal.stage}
                                </div>
                              </div>
                            </div>
                            <Badge variant="secondary">{formatCurrency(deal.value)}</Badge>
                          </div>
                        </Link>
                      </CardContent>
                    </Card>
                  ))}
                </TabsContent>

                <TabsContent value="leads" className="space-y-2 mt-0">
                  {filteredLeads?.map((lead) => (
                    <Card key={lead.id} className="hover-elevate">
                      <CardContent className="p-4">
                        <Link href="/leads">
                          <div className="flex items-center gap-3 cursor-pointer">
                            <Avatar>
                              <AvatarFallback className="bg-chart-3/20 text-chart-3 text-sm">
                                {lead.firstName.charAt(0)}{lead.lastName.charAt(0)}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <div className="font-medium">
                                {lead.firstName} {lead.lastName}
                              </div>
                              <div className="text-sm text-muted-foreground">
                                {lead.company} • {lead.email}
                              </div>
                            </div>
                            <Badge variant="outline">{lead.status}</Badge>
                          </div>
                        </Link>
                      </CardContent>
                    </Card>
                  ))}
                </TabsContent>
              </>
            )}
          </div>
        </Tabs>
      )}

      {!query && (
        <Card className="p-12">
          <div className="text-center">
            <SearchIcon className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-medium mb-2">Search your CRM</h3>
            <p className="text-muted-foreground">
              Find contacts, companies, deals, leads, and activities by name, email, or other details
            </p>
          </div>
        </Card>
      )}
    </div>
  );
}
