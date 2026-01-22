import {
  users,
  userProfiles,
  companies,
  contacts,
  deals,
  leads,
  activities,
  dealContacts,
  type User,
  type UserProfile,
  type Company,
  type Contact,
  type Deal,
  type Lead,
  type Activity,
  type DealContact,
  type InsertUserProfile,
  type InsertCompany,
  type InsertContact,
  type InsertDeal,
  type InsertLead,
  type InsertActivity,
  type InsertDealContact,
} from "@shared/schema";
import { db } from "./db";
import { eq, ilike, or, and, desc } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  
  // User Profiles
  getUserProfile(userId: string): Promise<UserProfile | undefined>;
  createUserProfile(profile: InsertUserProfile): Promise<UserProfile>;
  
  // Companies
  getCompanies(ownerId?: string): Promise<Company[]>;
  getCompany(id: string): Promise<Company | undefined>;
  createCompany(company: InsertCompany): Promise<Company>;
  updateCompany(id: string, company: Partial<InsertCompany>): Promise<Company | undefined>;
  deleteCompany(id: string): Promise<void>;
  
  // Contacts
  getContacts(ownerId?: string): Promise<Contact[]>;
  getContact(id: string): Promise<Contact | undefined>;
  createContact(contact: InsertContact): Promise<Contact>;
  updateContact(id: string, contact: Partial<InsertContact>): Promise<Contact | undefined>;
  deleteContact(id: string): Promise<void>;
  
  // Deals
  getDeals(ownerId?: string): Promise<Deal[]>;
  getDeal(id: string): Promise<Deal | undefined>;
  createDeal(deal: InsertDeal): Promise<Deal>;
  updateDeal(id: string, deal: Partial<InsertDeal>): Promise<Deal | undefined>;
  deleteDeal(id: string): Promise<void>;
  
  // Leads
  getLeads(ownerId?: string): Promise<Lead[]>;
  getLead(id: string): Promise<Lead | undefined>;
  createLead(lead: InsertLead): Promise<Lead>;
  updateLead(id: string, lead: Partial<InsertLead>): Promise<Lead | undefined>;
  deleteLead(id: string): Promise<void>;
  convertLead(id: string, userId: string): Promise<{ contact: Contact; deal: Deal }>;
  
  // Activities
  getActivities(userId?: string): Promise<Activity[]>;
  getActivity(id: string): Promise<Activity | undefined>;
  createActivity(activity: InsertActivity): Promise<Activity>;
  deleteActivity(id: string): Promise<void>;
  
  // Deal Contacts
  getDealContacts(dealId: string): Promise<DealContact[]>;
  createDealContact(dealContact: InsertDealContact): Promise<DealContact>;
  deleteDealContact(id: string): Promise<void>;
  
  // Search
  search(query: string): Promise<{
    contacts: Contact[];
    companies: Company[];
    deals: Deal[];
    leads: Lead[];
  }>;
}

export class DatabaseStorage implements IStorage {
  // Users
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }
  
  // User Profiles
  async getUserProfile(userId: string): Promise<UserProfile | undefined> {
    const [profile] = await db.select().from(userProfiles).where(eq(userProfiles.userId, userId));
    return profile;
  }
  
  async createUserProfile(profile: InsertUserProfile): Promise<UserProfile> {
    const [result] = await db.insert(userProfiles).values(profile).returning();
    return result;
  }
  
  // Companies
  async getCompanies(ownerId?: string): Promise<Company[]> {
    if (ownerId) {
      return db.select().from(companies).where(eq(companies.ownerId, ownerId)).orderBy(desc(companies.createdAt));
    }
    return db.select().from(companies).orderBy(desc(companies.createdAt));
  }
  
  async getCompany(id: string): Promise<Company | undefined> {
    const [company] = await db.select().from(companies).where(eq(companies.id, id));
    return company;
  }
  
  async createCompany(company: InsertCompany): Promise<Company> {
    const [result] = await db.insert(companies).values(company).returning();
    return result;
  }
  
  async updateCompany(id: string, company: Partial<InsertCompany>): Promise<Company | undefined> {
    const [result] = await db
      .update(companies)
      .set({ ...company, updatedAt: new Date() })
      .where(eq(companies.id, id))
      .returning();
    return result;
  }
  
  async deleteCompany(id: string): Promise<void> {
    await db.delete(companies).where(eq(companies.id, id));
  }
  
  // Contacts
  async getContacts(ownerId?: string): Promise<Contact[]> {
    if (ownerId) {
      return db.select().from(contacts).where(eq(contacts.ownerId, ownerId)).orderBy(desc(contacts.createdAt));
    }
    return db.select().from(contacts).orderBy(desc(contacts.createdAt));
  }
  
  async getContact(id: string): Promise<Contact | undefined> {
    const [contact] = await db.select().from(contacts).where(eq(contacts.id, id));
    return contact;
  }
  
  async createContact(contact: InsertContact): Promise<Contact> {
    const [result] = await db.insert(contacts).values(contact).returning();
    return result;
  }
  
  async updateContact(id: string, contact: Partial<InsertContact>): Promise<Contact | undefined> {
    const [result] = await db
      .update(contacts)
      .set({ ...contact, updatedAt: new Date() })
      .where(eq(contacts.id, id))
      .returning();
    return result;
  }
  
  async deleteContact(id: string): Promise<void> {
    await db.delete(contacts).where(eq(contacts.id, id));
  }
  
  // Deals
  async getDeals(ownerId?: string): Promise<Deal[]> {
    if (ownerId) {
      return db.select().from(deals).where(eq(deals.ownerId, ownerId)).orderBy(desc(deals.createdAt));
    }
    return db.select().from(deals).orderBy(desc(deals.createdAt));
  }
  
  async getDeal(id: string): Promise<Deal | undefined> {
    const [deal] = await db.select().from(deals).where(eq(deals.id, id));
    return deal;
  }
  
  async createDeal(deal: InsertDeal): Promise<Deal> {
    const [result] = await db.insert(deals).values(deal).returning();
    return result;
  }
  
  async updateDeal(id: string, deal: Partial<InsertDeal>): Promise<Deal | undefined> {
    const [result] = await db
      .update(deals)
      .set({ ...deal, updatedAt: new Date() })
      .where(eq(deals.id, id))
      .returning();
    return result;
  }
  
  async deleteDeal(id: string): Promise<void> {
    await db.delete(deals).where(eq(deals.id, id));
  }
  
  // Leads
  async getLeads(ownerId?: string): Promise<Lead[]> {
    if (ownerId) {
      return db.select().from(leads).where(eq(leads.ownerId, ownerId)).orderBy(desc(leads.createdAt));
    }
    return db.select().from(leads).orderBy(desc(leads.createdAt));
  }
  
  async getLead(id: string): Promise<Lead | undefined> {
    const [lead] = await db.select().from(leads).where(eq(leads.id, id));
    return lead;
  }
  
  async createLead(lead: InsertLead): Promise<Lead> {
    const [result] = await db.insert(leads).values(lead).returning();
    return result;
  }
  
  async updateLead(id: string, lead: Partial<InsertLead>): Promise<Lead | undefined> {
    const [result] = await db
      .update(leads)
      .set({ ...lead, updatedAt: new Date() })
      .where(eq(leads.id, id))
      .returning();
    return result;
  }
  
  async deleteLead(id: string): Promise<void> {
    await db.delete(leads).where(eq(leads.id, id));
  }
  
  async convertLead(id: string, userId: string): Promise<{ contact: Contact; deal: Deal }> {
    const lead = await this.getLead(id);
    if (!lead) throw new Error("Lead not found");
    
    // Create contact from lead
    const contact = await this.createContact({
      firstName: lead.firstName,
      lastName: lead.lastName,
      email: lead.email,
      phone: lead.phone,
      title: lead.title,
      notes: lead.notes,
      ownerId: userId,
    });
    
    // Create deal from lead
    const deal = await this.createDeal({
      name: `${lead.firstName} ${lead.lastName} - New Opportunity`,
      value: "0",
      stage: "qualified",
      probability: 30,
      ownerId: userId,
      description: `Converted from lead: ${lead.company || ""}`,
    });
    
    // Update lead with conversion info
    await db
      .update(leads)
      .set({
        convertedContactId: contact.id,
        convertedDealId: deal.id,
        status: "qualified",
        updatedAt: new Date(),
      })
      .where(eq(leads.id, id));
    
    return { contact, deal };
  }
  
  // Activities
  async getActivities(userId?: string): Promise<Activity[]> {
    if (userId) {
      return db.select().from(activities).where(eq(activities.userId, userId)).orderBy(desc(activities.createdAt));
    }
    return db.select().from(activities).orderBy(desc(activities.createdAt));
  }
  
  async getActivity(id: string): Promise<Activity | undefined> {
    const [activity] = await db.select().from(activities).where(eq(activities.id, id));
    return activity;
  }
  
  async createActivity(activity: InsertActivity): Promise<Activity> {
    const [result] = await db.insert(activities).values(activity).returning();
    return result;
  }
  
  async deleteActivity(id: string): Promise<void> {
    await db.delete(activities).where(eq(activities.id, id));
  }
  
  // Deal Contacts
  async getDealContacts(dealId: string): Promise<DealContact[]> {
    return db.select().from(dealContacts).where(eq(dealContacts.dealId, dealId));
  }
  
  async createDealContact(dealContact: InsertDealContact): Promise<DealContact> {
    const [result] = await db.insert(dealContacts).values(dealContact).returning();
    return result;
  }
  
  async deleteDealContact(id: string): Promise<void> {
    await db.delete(dealContacts).where(eq(dealContacts.id, id));
  }
  
  // Search
  async search(query: string): Promise<{
    contacts: Contact[];
    companies: Company[];
    deals: Deal[];
    leads: Lead[];
  }> {
    const searchPattern = `%${query}%`;
    
    const [contactResults, companyResults, dealResults, leadResults] = await Promise.all([
      db.select().from(contacts).where(
        or(
          ilike(contacts.firstName, searchPattern),
          ilike(contacts.lastName, searchPattern),
          ilike(contacts.email, searchPattern)
        )
      ).limit(10),
      db.select().from(companies).where(
        or(
          ilike(companies.name, searchPattern),
          ilike(companies.industry, searchPattern)
        )
      ).limit(10),
      db.select().from(deals).where(
        ilike(deals.name, searchPattern)
      ).limit(10),
      db.select().from(leads).where(
        or(
          ilike(leads.firstName, searchPattern),
          ilike(leads.lastName, searchPattern),
          ilike(leads.email, searchPattern),
          ilike(leads.company, searchPattern)
        )
      ).limit(10),
    ]);
    
    return {
      contacts: contactResults,
      companies: companyResults,
      deals: dealResults,
      leads: leadResults,
    };
  }
}

export const storage = new DatabaseStorage();
