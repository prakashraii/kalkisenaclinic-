export type MapMarker = {
  id: string;
  left: string;
  top: string;
};

export type GeoCountry = {
  id: string;
  name: string;
};

export type ImpactStat = {
  value: string;
  label: string;
};

/** Positions on /images/mapnepal.svg — KTM valley (Bagmati center) + Janakpur (Madhesh south). */
export const geoMapMarkers: MapMarker[] = [
  { id: "janakpur", left: "71%", top: "86%" },
  { id: "kathmandu", left: "63%", top: "64%" },
  { id: "lalitpur", left: "62%", top: "69%" },
  { id: "bhaktapur", left: "67%", top: "65%" },
];

export const geoCountriesLeft: GeoCountry[] = [
  { id: "janakpur", name: "Janakpur" },
  { id: "kathmandu", name: "Kathmandu" },
];

export const geoCountriesRight: GeoCountry[] = [
  { id: "lalitpur", name: "Lalitpur" },
  { id: "bhaktapur", name: "Bhaktapur" },
];

export const geoCountries: GeoCountry[] = [...geoCountriesLeft, ...geoCountriesRight];

export const impactStats: ImpactStat[] = [
  { value: "1400+", label: "Free Clinics" },
  { value: "1.2 M", label: "Patients Served Annually" },
  { value: "5 M", label: "Patients Visits Annualy" },
  { value: "243K+", label: "Members" },
];
