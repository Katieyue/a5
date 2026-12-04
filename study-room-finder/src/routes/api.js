var base_url = "https://anteaterapi.com/v2/rest/studyRooms";

function buildQuery(filters) {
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

const locImages = [
  {
    id: 0,
    location: "Plaza Verde",
    url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbeICCPJP57wZMj9_xwjScjodT48BBlebT7gXJP1_0WY9xxh1B0dczXry4&s=10",
  },
  {
    id: 1,
    location: "Multimedia Resources Center",
    url: "https://www.instagram.com/p/CcWSR6FPrY7/",
  },
  {
    id: 2,
    location: "",
    url: "https://ucisummersession.wordpress.com/wp-content/uploads/2016/02/asl456-bar-1.jpg",
  },
  {
    id: 3,
    location: "Science Library",
    url: "https://www.lib.uci.edu/sites/all/images/GRR-SL-3.jpg",
  },
  {
    id: 4,
    location: "Grunigen Medical Library",
    url: "https://grunigen.lib.uci.edu/sites/grunigen/files/2022-02/GMLClassroom.jpg",
  },
  {
    id: 5,
    location: "Gateway Study Center",
    url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTU0ZV1u7tN1TkgOJTrsYcrb3Qc556B7Zg5BSah03aSq0133R7KKT8MuE&s=10",
  },
  {
    id: 6,
    location: "Langson Library",
    url: "https://www.lib.uci.edu/sites/default/files/img/library-floor/ll1-study1.jpg",
  },
  {
    id: 7,
    location: "Anteater Learning Pavilion",
    url: "https://lmnarchitects.com/wp-content/uploads/2021/12/Anteater-Learning-Pavilion-University-of-California-Irvine_60-2000x1334.jpg",
  },
];

// export async function getRooms(filters) {
//   const res = fetch(`${base_url}?${buildQuery(filters)}/`).then((res) =>
//     res.json(),
//   );
// }
