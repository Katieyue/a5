import {
  Input,
  InputRightElement,
  InputGroup,
  HStack,
  VStack,
  SimpleGrid,
  Text,
  Button,
  Spinner,
  Image,
  LinkBox,
  LinkOverlay,
  useDisclosure,
  Center,
  Box,
} from "@chakra-ui/react";
import { IoSearch } from "react-icons/io5";
import { CiFilter } from "react-icons/ci";
import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { baseUrl } from "../routes/api";
import buildQuery from "../routes/api";
import FilterModal from "./FilterModal";
import RoomCard from "./RoomCard";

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

  const handleInputChange = (event) => {
    setSearchString(event.target.value);
  };

  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <Box maxW="lg" p={5} display="flex" alignItems="center" mx="auto">
      <SimpleGrid columns={1} spacingY="10px" padding="25px">
        <Text>
          <strong>Find a study room!</strong>
        </Text>

        <HStack className="searchBar">
          <InputGroup width="auto">
            <Input
              placeholder="Search..."
              value={searchString}
              onChange={handleInputChange}
              size="md"
              size="md"
              aria-label="search input"
            />
            <InputRightElement width="1.5rem">
              <IoSearch />
            </InputRightElement>
          </InputGroup>
          <Button
            onClick={onOpen}
            aria-label="filter button"
            colorScheme="blue"
          >
            <CiFilter />
          </Button>
          <FilterModal
            isOpen={isOpen}
            onClose={onClose}
            currFilters={filters}
            onFilter={setFilters}
          />
        </HStack>
        <Center>
          {loading && (
            <Spinner
              thickness="4px"
              speed="0.65s"
              emptyColor="gray.200"
              color="blue.500"
              size="xl"
            />
          )}
        </Center>

        {error && <Text>{error}</Text>}
        {!loading && !error && finalDisplayedRooms.length == 0 && (
          <>
            <Text>No rooms matching the specifications. </Text>
            <Image
              src="/petr.PNG"
              alt="petr drawing"
              height="300px"
              width="100%"
            />
          </>
        )}

        <>
          {finalDisplayedRooms.map((room) => (
            <Link key={room.id} to={`/rooms/${room.id}`}>
              <RoomCard room={room} />
            </Link>
          ))}
        </>
      </SimpleGrid>
    </Box>
  );
}
