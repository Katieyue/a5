import {
  Input,
  InputRightElement,
  InputGroup,
  HStack,
  VStack,
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Text,
  Button,
  Spinner,
  Image,
  LinkBox,
  LinkOverlay,
} from "@chakra-ui/react";
import { IoSearch } from "react-icons/io5";
import { CiFilter } from "react-icons/ci";
import { useState, useEffect, useMemo } from "react";
import { locImages } from "../routes/api";
import { Link } from "react-router-dom";
// import { useSearchParams } from "react-router-dom";

const baseUrl = "https://anteaterapi.com/v2/rest/studyRooms";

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

export default function SearchPage() {
  const [searchString, setSearchString] = useState("");
  const [rooms, setRooms] = useState([]);
  const [filters, setFilters] = useState({
    location: "",
    capacityMin: "",
    isTechEnhanced: false,
    // dates: today,
  });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`${baseUrl}?${buildQuery(filters)}`)
      .then((res) => res.json())
      .then((res) => {
        if (!res.ok) throw new Error(res.message);
        setRooms(res.data);
        setError(null);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [filters]);

  // filters by search bar from alr filtered results (via modal specs, call to api)
  const finalDisplayedRooms = useMemo(() => {
    return rooms.filter((room) => {
      return (
        room.name?.toLowerCase().includes(searchString.toLowerCase()) ||
        room.location?.toLowerCase().includes(searchString.toLowerCase()) ||
        room.description?.toLowerCase().includes(searchString.toLowerCase()) ||
        room.directions?.toLowerCase().includes(searchString.toLowerCase())
      );
    });
  }, [rooms, searchString]);

  const handleInputChange = (e) => {
    setSearchString(e.target.value);
  };

  return (
    <VStack align="stretch">
      <Text>Find a study room</Text>

      <HStack className="searchBar">
        {loading && (
          <Spinner
            thickness="4px"
            speed="0.65s"
            emptyColor="gray.200"
            color="blue.500"
            size="xl"
          />
        )}
        {error && <Text>{error}</Text>}
        {!loading && !error && finalDisplayedRooms == 0 && (
          <Text>No rooms matching the specifications. </Text>
        )}
        <InputGroup width="auto">
          <Input
            placeholder="Search..."
            value={searchString}
            onChange={handleInputChange}
            size="md"
            htmlSize={20}
            width="auto"
          />
          <InputRightElement>
            <IoSearch />
          </InputRightElement>
        </InputGroup>
        <Button leftIcon={<CiFilter />}>Filter</Button>
      </HStack>
      <>
        {finalDisplayedRooms.map((room) => (
          <Link key={room.id} to={`/rooms/${room.id}`}>
            <Card key={room.id}>
              <CardHeader>
                {room.location}, {room.name}
              </CardHeader>
              <CardBody>
                <Image
                  src={room.imageUrl ?? locImages[room.location]}
                  alt={`${room.location} image`}
                ></Image>
                <Text>Max capacity: {room.capacity ?? `N/A`} </Text>
              </CardBody>
            </Card>
          </Link>
        ))}
      </>
    </VStack>
  );
}
