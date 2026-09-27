export type MeetOurTeamMember = {
  id: string;
  imageNotClicked: string;
  imageClicked: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
};

export const meetOurTeamMembers: MeetOurTeamMember[] = [
  {
    id: "jay-sah",
    imageNotClicked: "/images/our-meet/notclicked/01js.png",
    imageClicked: "/images/our-meet/onclicked/01js.png",
    imageAlt: "Kalki Jay Sah",
    imageWidth: 292,
    imageHeight: 379,
  },
  {
    id: "uma-prasad-chairman",
    imageNotClicked: "/images/our-meet/notclicked/02druma.png",
    imageClicked: "/images/our-meet/onclicked/02usp.png",
    imageAlt: "Dr Uma Shankar Prasad, Chairman",
    imageWidth: 292,
    imageHeight: 379,
  },
  {
    id: "ajay-mishra",
    imageNotClicked: "/ourmeet/3_unclicked.png",
    imageClicked: "/ourmeet/3_clicked.png",
    imageAlt: "Dr Ajay Mishra, Chairman",
    imageWidth: 229,
    imageHeight: 367,
  },
  {
    id: "awadhesh-sah",
    imageNotClicked: "/ourmeet/4_unclicked.png",
    imageClicked: "/ourmeet/4_clicked.png",
    imageAlt: "Dr Awadhesh Sah, Vice Chairman",
    imageWidth: 229,
    imageHeight: 367,
  },
  {
    id: "pancha-kumari-manandhar",
    imageNotClicked: "/ourmeet/5_unclicked.png",
    imageClicked: "/ourmeet/5_clicked.png",
    imageAlt: "Dr Pancha Kumari Manandhar, Vice Chairman",
    imageWidth: 228,
    imageHeight: 367,
  },
];
