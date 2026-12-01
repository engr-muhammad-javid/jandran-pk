export type PageSection = readonly [heading: string, body: string];

export interface CompanyPage {
  label: string;
  heading: string;
  intro: string;
  group: 'Company' | 'Operations' | 'Enquiries';
  sections: PageSection[];
}

export const companyPages = {
  about: {
    label: 'About us', heading: 'A company with Pakistan in focus',
    intro: 'Jandran Petroleum Services (Pvt) Ltd intends to operate in Pakistan’s petroleum and fuel station sector. This profile introduces the business and the people its proposed services would support.',
    group: 'Company', sections: [
      ['For motorists', 'A driver choosing a stop needs clear information about its location, opening hours, facilities and available fuels. Those details form the basis of the proposed station directory.'],
      ['For commercial operators', 'Fleet operators and goods transporters plan around routes and vehicle requirements. The proposed service catalogue makes room for fleet enquiries alongside everyday retail information.'],
      ['For prospective partners', 'Landowners, dealers and corporate clients will need a clear point of contact and published commercial terms. Management will confirm the operating model before a formal enquiry process opens.'],
    ],
  },
  values: {
    label: 'Vision and values', heading: 'Principles for the forecourt',
    intro: 'These proposed statements give management a starting point for defining how Jandran should serve customers, colleagues and business partners.',
    group: 'Company', sections: [
      ['Our proposed vision', 'Make it easier for people travelling across Pakistan to identify a suitable fuel stop and understand what to expect when they arrive.'],
      ['Our proposed mission', 'Develop a practical retail fuel service around clear station information, attentive customer care and responsible site management.'],
      ['Clarity', 'Publish prices, product descriptions, opening hours and facility details in language a visitor can readily understand.'],
      ['Care and accountability', 'Give colleagues a clear way to report a concern and assign responsibility for keeping public information accurate.'],
    ],
  },
  'products-services': {
    label: 'Products and services', heading: 'Fuel and service planning',
    intro: 'The following categories are being considered for the service catalogue. Product specifications, commercial terms and availability require management confirmation.',
    group: 'Operations', sections: [
      ['Motor spirit', 'The proposed petrol listing would identify the grade, the sites offering it and the date the information was checked. Drivers could then compare the listing with their vehicle manufacturer’s guidance.'],
      ['High-speed diesel', 'A diesel entry would list availability by site and any forecourt access information relevant to commercial vehicles.'],
      ['Lubricants and fleet enquiries', 'Potential listings include vehicle lubricant enquiries and fleet arrangements. Product brands, account terms and service areas would be published once agreed.'],
    ],
  },
  'fuel-stations': {
    label: 'Fuel stations', heading: 'Explore the station directory',
    intro: 'Try the sample directory by area, fuel or facility. Every record is demonstration data for a design review.',
    group: 'Operations', sections: [
      ['What a listing will show', 'Each approved entry can bring together its district, city, address, available fuels, facilities, opening hours and service status.'],
      ['Before a site is listed', 'The site team would verify location and access information, confirm which facilities are available and nominate a contact to keep the listing current.'],
    ],
  },
  hse: {
    label: 'Health, safety and environment', heading: 'Care at every stage',
    intro: 'The proposed HSE framework identifies the information that drivers, site teams and partners would need before and during a visit.',
    group: 'Operations', sections: [
      ['People on the forecourt', 'Site-specific guidance should address pedestrian routes, vehicle movements and accessible customer assistance. Signage and staff instructions would reflect the approved site layout.'],
      ['Training and reporting', 'Management would assign responsibilities for induction, incident reporting and follow-up. Published procedures should identify the person responsible for each action.'],
      ['Environmental management', 'Site planning should cover waste handling, water management and local reporting responsibilities. Targets and results would need a defined scope and supporting records.'],
    ],
  },
  opportunities: {
    label: 'Business opportunities', heading: 'A starting point for partnerships',
    intro: 'Prospective dealers, landowners and commercial partners can explore the information a future business enquiry would require. Partnership models and selection criteria are under review.',
    group: 'Enquiries', sections: [
      ['Site proposals', 'A future site proposal could outline the district, road access, available land and existing use. Keep ownership records and sensitive documents for a verified application channel.'],
      ['Dealership enquiries', 'A prospective dealer would need published eligibility criteria, an explanation of the operating model and a point of contact before submitting an application.'],
      ['Commercial partnerships', 'Organisations could introduce a proposed service or supply relationship and describe its relevance to retail operations. Contract terms and onboarding arrangements require approval.'],
    ],
  },
  gallery: {
    label: 'Gallery', heading: 'Forecourt perspectives',
    intro: 'A visual study of forecourt architecture, roadside settings and industrial form. The images illustrate design ideas for this preview.',
    group: 'Company', sections: [],
  },
  careers: {
    label: 'Careers', heading: 'People and future roles',
    intro: 'A future careers service would publish approved openings with a location, responsibilities and a verified application route. This design preview contains no vacancy listings.',
    group: 'Enquiries', sections: [
      ['Forecourt roles', 'Potential role profiles would describe shift patterns, customer-facing duties and required site training so applicants could assess suitability.'],
      ['Technical and office functions', 'Role descriptions would set out reporting lines, qualifications and workplace arrangements for operations support and office-based positions.'],
      ['Applying in the future', 'Once recruitment is authorised, each listing should state the closing date, documents requested and the company’s applicant privacy arrangements.'],
    ],
  },
  contact: {
    label: 'Contact', heading: 'Start an enquiry',
    intro: 'Try the demonstration form with sample details. It validates entries in this browser and sends no message. Official contact channels will follow management approval.',
    group: 'Enquiries', sections: [],
  },
  privacy: {
    label: 'Privacy', heading: 'Privacy in this preview',
    intro: 'This draft explains what happens when you use the demonstration site. Management will review the production privacy notice before launch.',
    group: 'Company', sections: [
      ['Demonstration forms', 'The form checks the values you enter in the current page. The site does not submit them to an inbox, a database or an external form provider. Use sample information when testing.'],
      ['Station search', 'Directory filters work with sample records. The search does not request your device location or contact a third-party map service.'],
      ['Hosting and production review', 'The hosting provider may process ordinary web request information when serving pages. The production notice will need to identify the responsible company contact, applicable providers, data uses and retention periods.'],
    ],
  },
} satisfies Record<string, CompanyPage>;

export type CompanySlug = keyof typeof companyPages;
export const pageSlugs = Object.keys(companyPages) as CompanySlug[];
