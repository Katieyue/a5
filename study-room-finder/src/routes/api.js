export const baseUrl = "https://anteaterapi.com/v2/rest/studyRooms";

export default function buildQuery(filters) {
  const params = new URLSearchParams();
  if (filters.location) {
    params.set("location", filters.location);
  }
  if (filters.capacityMin) {
    params.set("capacityMin", filters.capacityMin);
  }
  if (filters.isTechEnhanced) {
    params.set("isTechEnhanced", true);
  }
  return params.toString();
}

export const allLocations = [
  "Plaza Verde",
  "Multimedia Resources Center",
  "Science Library",
  "Grunigen Medical Library",
  "Gateway Study Center",
  "Langson Library",
  "Anteater Learning Pavilion",
];

export const locImages = [
  {
    "Plaza Verde":
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbeICCPJP57wZMj9_xwjScjodT48BBlebT7gXJP1_0WY9xxh1B0dczXry4&s=10",
  },
  {
    "Multimedia Resources Center": "https://www.instagram.com/p/CcWSR6FPrY7/",
  },
  {
    "": "https://ucisummersession.wordpress.com/wp-content/uploads/2016/02/asl456-bar-1.jpg",
  },
  {
    "Science Library": "https://www.lib.uci.edu/sites/all/images/GRR-SL-3.jpg",
  },
  {
    "Grunigen Medical Library":
      "https://grunigen.lib.uci.edu/sites/grunigen/files/2022-02/GMLClassroom.jpg",
  },
  {
    "Gateway Study Center":
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTU0ZV1u7tN1TkgOJTrsYcrb3Qc556B7Zg5BSah03aSq0133R7KKT8MuE&s=10",
  },
  {
    "Langson Library":
      "https://www.lib.uci.edu/sites/default/files/img/library-floor/ll1-study1.jpg",
  },
  {
    "Anteater Learning Pavilion":
      "https://lmnarchitects.com/wp-content/uploads/2021/12/Anteater-Learning-Pavilion-University-of-California-Irvine_60-2000x1334.jpg",
  },
];
