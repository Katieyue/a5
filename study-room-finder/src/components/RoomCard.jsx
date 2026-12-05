import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Text,
  Image,
} from "@chakra-ui/react";
import { locImages } from "../routes/api";

export default function RoomCard({ room }) {
  return (
    <Card key={room.id} maxW="md" _hover={{ bg: "#c6e7ff" }}>
      <CardHeader>
        {room.location}, {room.name}
      </CardHeader>
      <CardBody>
        <Image
          src={room.imageUrl ?? locImages[room.location]}
          alt={`${room.location} image`}
          height="300px"
          width="100%"
          objectFit="cover"
        ></Image>
        <Text>Max capacity: {room.capacity ?? `N/A`} </Text>
      </CardBody>
    </Card>
  );
}
