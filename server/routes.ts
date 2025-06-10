import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactSchema.parse(req.body);
      const contact = await storage.createContact(validatedData);
      
      // In a real application, you would send an email here
      console.log("New contact form submission:", contact);
      
      res.json({ 
        success: true, 
        message: "Contacto recibido exitosamente",
        id: contact.id 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          message: "Datos inválidos", 
          errors: error.errors 
        });
      } else {
        console.error("Error processing contact:", error);
        res.status(500).json({ 
          message: "Error interno del servidor" 
        });
      }
    }
  });

  // Get all contacts (for admin purposes - not exposed in frontend)
  app.get("/api/contacts", async (req, res) => {
    try {
      const contacts = await storage.getAllContacts();
      res.json(contacts);
    } catch (error) {
      console.error("Error fetching contacts:", error);
      res.status(500).json({ 
        message: "Error interno del servidor" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
