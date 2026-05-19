import { Request, Response } from 'express';
import { LeadService } from '../services/lead.service';
import { convertToCSV } from '../utils/csvExport';

export const getLeads = async (req: Request, res: Response): Promise<void> => {
  try {
    const result = await LeadService.getLeads(req.query);
    res.status(200).json(result);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getLeadById = async (req: Request, res: Response): Promise<void> => {
  try {
    const lead = await LeadService.getLeadById(req.params.id);
    res.status(200).json(lead);
  } catch (error: any) {
    res.status(404).json({ message: error.message });
  }
};

export const createLead = async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ message: 'Not authorized' });
      return;
    }
    const lead = await LeadService.createLead(req.body, req.user._id.toString());
    res.status(201).json(lead);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const updateLead = async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ message: 'Not authorized' });
      return;
    }

    let updateData = req.body;
    if (req.user.role === 'Sales User') {
      // Sales User can ONLY update status
      if (req.body.name || req.body.email || req.body.source) {
        res.status(403).json({ message: 'Sales users are only allowed to update the lead status.' });
        return;
      }
      updateData = { status: req.body.status };
    }

    const lead = await LeadService.updateLead(req.params.id, updateData);
    res.status(200).json(lead);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteLead = async (req: Request, res: Response): Promise<void> => {
  try {
    const result = await LeadService.deleteLead(req.params.id);
    res.status(200).json(result);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const exportLeads = async (req: Request, res: Response): Promise<void> => {
  try {
    const leads = await LeadService.getAllLeadsForExport(req.query);
    const fields = ['name', 'email', 'status', 'source', 'createdAt', 'createdBy.name'];
    const csv = convertToCSV(leads, fields);

    res.header('Content-Type', 'text/csv');
    res.attachment('leads.csv');
    res.status(200).send(csv);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
