import Lead from '../models/Lead';
import { ILead } from '../interfaces/lead.interface';
import { getPaginationData } from '../utils/pagination';

export class LeadService {
  static async getLeads(queryParams: {
    page?: string;
    limit?: string;
    search?: string;
    status?: string;
    source?: string;
    sort?: string;
  }) {
    const { page, limit, search, status, source, sort } = queryParams;
    const { skip, limit: limitNum, page: pageNum } = getPaginationData({ page, limit });

    const query: any = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    if (status) query.status = status;
    if (source) query.source = source;

    let sortOption: any = { createdAt: -1 };
    if (sort === 'Oldest') {
      sortOption = { createdAt: 1 };
    }

    const leads = await Lead.find(query)
      .sort(sortOption)
      .skip(skip)
      .limit(limitNum)
      .populate('createdBy', 'name email');

    const total = await Lead.countDocuments(query);

    return {
      leads,
      pagination: {
        total,
        page: pageNum,
        pages: Math.ceil(total / limitNum),
      },
    };
  }

  static async getLeadById(id: string) {
    const lead = await Lead.findById(id).populate('createdBy', 'name email');
    if (!lead) {
      throw new Error('Lead not found');
    }
    return lead;
  }

  static async createLead(leadData: Partial<ILead>, createdById: string) {
    const lead = await Lead.create({
      ...leadData,
      createdBy: createdById,
    });
    return lead;
  }

  static async updateLead(id: string, leadData: Partial<ILead>) {
    const lead = await Lead.findById(id);
    if (!lead) {
      throw new Error('Lead not found');
    }

    lead.name = leadData.name || lead.name;
    lead.email = leadData.email || lead.email;
    lead.status = leadData.status || lead.status;
    lead.source = leadData.source || lead.source;

    return await lead.save();
  }

  static async deleteLead(id: string) {
    const lead = await Lead.findById(id);
    if (!lead) {
      throw new Error('Lead not found');
    }
    await lead.deleteOne();
    return { message: 'Lead removed' };
  }

  static async getAllLeadsForExport(queryParams: {
    search?: string;
    status?: string;
    source?: string;
    sort?: string;
  }) {
    const { search, status, source, sort } = queryParams;
    const query: any = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    if (status) query.status = status;
    if (source) query.source = source;

    let sortOption: any = { createdAt: -1 };
    if (sort === 'Oldest') {
      sortOption = { createdAt: 1 };
    }

    return await Lead.find(query).sort(sortOption).populate('createdBy', 'name email').lean();
  }
}
