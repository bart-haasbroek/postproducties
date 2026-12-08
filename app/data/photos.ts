export interface Photo {
  /** Grote versie voor de lightbox (bestandsnaam in /public/images). */
  url: string;
  /** Kleine versie voor het raster. */
  thumb: string;
  /** Categorieën voor het filter (een foto mag er meerdere hebben). */
  categories: string[];
}

export const photos: Photo[] = [
  { url: "05-16-2018-Marianne-12-2000x1200", thumb: "05-16-2018-Marianne-12-1024x683", categories: ["Portret"] },
  { url: "Workshop_V1-19-2000x1200", thumb: "Workshop_V1-19-1024x682", categories: ["Bruiloft"] },
  { url: "05-16-2018-Marianne-21-2000x1200", thumb: "05-16-2018-Marianne-21-1024x683", categories: ["Portret"] },
  { url: "vDuijn-16-09-24-2000x1200", thumb: "vDuijn-16-09-24-1024x683", categories: ["Familie"] },
  { url: "vDuijn-16-09-39-2000x1200", thumb: "vDuijn-16-09-39-1024x683", categories: ["Koppels"] },
  { url: "vDuijn-16-09-45-2000x1200", thumb: "vDuijn-16-09-45-1024x683", categories: ["Koppels"] },
  { url: "vDuijn-16-09-61", thumb: "vDuijn-16-09-61-768x1166", categories: ["Familie"] },
  { url: "11-11-18-Familie-Hockx-30-2000x1200", thumb: "11-11-18-Familie-Hockx-30-1024x683", categories: ["Koppels"] },
  { url: "11-11-18-Familie-Hockx-37-2000x1200", thumb: "11-11-18-Familie-Hockx-37-1024x683", categories: ["Koppels"] },
  { url: "18-11-18-Juffermans-14-2000x1200", thumb: "18-11-18-Juffermans-14-1024x683", categories: ["Familie"] },
  { url: "20180502-1018DSC02504-2000x1200", thumb: "20180502-1018DSC02504-1024x683", categories: ["Zakelijk"] },
  { url: "20180502-1206DSC02762-2000x1200", thumb: "20180502-1206DSC02762-1024x683", categories: ["Zakelijk"] },
  { url: "AnneMarjolein-07-10-15-15-2000x1200", thumb: "AnneMarjolein-07-10-15-15-1024x682", categories: ["Koppels"] },
  { url: "AnneMarjolein-07-10-15-19-2000x1200", thumb: "AnneMarjolein-07-10-15-19-1024x621", categories: ["Koppels"] },
  { url: "DSC01913-2000x1200", thumb: "DSC01913-1024x682", categories: ["Familie"] },
  { url: "DSC01950-2000x1200", thumb: "DSC01950-1024x682", categories: ["Familie"] },
  { url: "DSC05636-2000x1200", thumb: "DSC05636-1024x682", categories: ["Zakelijk"] },
  { url: "NielsvDelft22-10-8-2000x1200", thumb: "NielsvDelft22-10-8-1024x683", categories: ["Zakelijk"] },
  { url: "Peter-van-Egmond_0010-114-2000x1200", thumb: "Peter-van-Egmond_0010-114-1024x682", categories: ["Familie"] },
  { url: "PeterElise02_10-10-15-5-2000x1200", thumb: "PeterElise02_10-10-15-5-1024x682", categories: ["Bruiloft"] },
  { url: "Portret_Arnold-20-2000x1200", thumb: "Portret_Arnold-20-1024x682", categories: ["Portret"] },
  { url: "Workshop_V2-1-2000x1200", thumb: "Workshop_V2-1-1024x682", categories: ["Bruiloft"] },
  { url: "08-24-2020_Christine-en-Apollo-152-2048x1365", thumb: "08-24-2020_Christine-en-Apollo-152-1024x683", categories: ["Bruiloft"] },
  { url: "08-24-2020_Christine-en-Apollo-205-2048x1365", thumb: "08-24-2020_Christine-en-Apollo-205-1024x683", categories: ["Portret"] },
  { url: "08-24-2020_Christine-en-Apollo-223-2048x1365", thumb: "08-24-2020_Christine-en-Apollo-223-1024x683", categories: ["Koppels"] },
  { url: "08-24-2020_Christine-en-Apollo-265-2048x1365", thumb: "08-24-2020_Christine-en-Apollo-265-1024x683", categories: ["Koppels"] },
  { url: "20180610-1455DSC03596-2048x1346", thumb: "20180610-1455DSC03596-1024x673", categories: ["Bruiloft"] },
  { url: "AnneMarjolein-07-10-15-4-2048x1363", thumb: "AnneMarjolein-07-10-15-4-1024x682", categories: ["Koppels"] },
  { url: "DSC08666-1365x2048", thumb: "DSC08666-683x1024", categories: ["Portret"] },
  { url: "VikingFit-02-2022-12-2048x1365", thumb: "VikingFit-02-2022-12-1024x683", categories: ["Zakelijk"] },
  { url: "VikingFit-02-2022-119-2048x1365", thumb: "VikingFit-02-2022-119-1024x683", categories: ["Zakelijk"] },
];
