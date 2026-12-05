import {
  Text,
  Spinner,
  VStack,
  HStack,
  Container,
  Center,
  Image,
  SimpleGrid,
} from "@chakra-ui/react";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { baseUrl, locImages } from "../routes/api";
import { Link } from "react-router-dom";
import { IoIosArrowBack } from "react-icons/io";

export default function RoomPage() {
  const { id } = useParams();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [room, setRoom] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch(`${baseUrl}/${id}`)
      .then((res) => res.json())
      .then((res) => {
        if (!res.ok) throw new Error(res.message);
        setRoom(res.data);
        setError(null);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);
  if (loading) {
    return (
      <Center>
        <Spinner
          thickness="4px"
          speed="0.65s"
          emptyColor="gray.200"
          color="blue.500"
          size="xl"
        />
      </Center>
    );
  }
  if (error) return <Text>{error}</Text>;

  return (
    <Container>
      <VStack align="start" spacing="5px">
        <Link to="/">
          <HStack>
            <IoIosArrowBack />
            <Text>Back</Text>
          </HStack>
        </Link>
        <h1>{room.location || ""}</h1>
        <Image
          src={room.imageUrl ?? locImages[room.location]}
          alt={`${room.location} image`}
          height="300px"
          width="100%"
          objectFit="cover"
        />
        <Text>
          <strong>Room: </strong>
          {room.name || "N/A"}
        </Text>
        {room.capacity && (
          <Text>
            <strong>Capacity: </strong>
            {(room.capacity != null && room.capacity) ?? `N/A`}
          </Text>
        )}

        <Text>
          <strong>Tech enhanced: </strong>
          {room.techEnhanced ? "Yes" : "No"}
        </Text>

        {room.url && (
          <Text>
            <strong>Link to site: </strong>
            <a href={room.url} target="_blank" rel="noreferrer">
              {room.url}
            </a>
          </Text>
        )}
        {room.description && (
          <Text>
            <strong>Description: </strong>
            {room.description}
          </Text>
        )}
        {room.directions && (
          <Text>
            <strong>Directions: </strong>
            {room.directions}
          </Text>
        )}
      </VStack>
    </Container>
  );
}
