import { Text, Spinner } from "@chakra-ui/react";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { baseUrl } from "../routes/api";
import { Link } from "react-router-dom";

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
    <>
      <Link to="/">Back </Link>
      <Text>{room.location}</Text>
      <img src={room.imageUrl} />
      <Text>Room: {room.name}</Text>
      <Text>Capacity: {room.capacity}</Text>
      <Text>Description: {room.description}</Text>
      <Text>Directions: {room.directions}</Text>
      <Text>Tech enhanced: {room.techEnhanced}</Text>
      <Text>
        Link to site: <a href={room.url} />
      </Text>
    </>
  );
}
