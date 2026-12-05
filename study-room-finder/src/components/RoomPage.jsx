import { Text, Spinner, VStack, HStack, Container } from "@chakra-ui/react";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { baseUrl } from "../routes/api";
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
      <Spinner
        thickness="4px"
        speed="0.65s"
        emptyColor="gray.200"
        color="blue.500"
        size="xl"
      />
    );
  }
  if (error) return <Text>{error}</Text>;

  return (
    <Container>
      <Link to="/">
        <HStack>
          <IoIosArrowBack />
          <Text>Back</Text>
        </HStack>
      </Link>
      <h1>{room.location}</h1>
      <img src={room.imageUrl} />

      <VStack align="start" spacing="5px">
        <Text>
          <strong>Room: </strong>
          {room.name}
        </Text>
        {room.capacity && (
          <Text>
            <strong>Capacity: </strong>
            {room.capacity}
          </Text>
        )}

        <Text>
          <strong>Tech enhanced: </strong>
          {room.techEnhanced}
        </Text>

        {room.url && (
          <Text>
            <strong>Link to site: </strong>
            <a href={room.url} />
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
