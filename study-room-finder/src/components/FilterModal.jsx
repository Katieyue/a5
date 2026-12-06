import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  Select,
  HStack,
  VStack,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
  Button,
  FormControl,
  FormLabel,
  FormErrorMessage,
  FormHelperText,
  Heading,
} from "@chakra-ui/react";
import { baseUrl } from "../routes/api";
import { useState } from "react";
import { allLocations } from "../routes/api";
import { Form } from "react-router-dom";

function FilterModal({ isOpen, onClose, currFilters, onFilter }) {
  const [modalFilter, setModalFilter] = useState(currFilters);

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose} size="md">
        <ModalOverlay />

        <ModalContent>
          <ModalHeader>
            <Heading>Filter rooms</Heading>
          </ModalHeader>
          <ModalCloseButton />

          <ModalBody>
            <VStack spacing="5px">
              <FormControl>
                <FormLabel>Location:</FormLabel>
                <Select
                  placeholder="Select location"
                  value={modalFilter.location}
                  onChange={(e) =>
                    setModalFilter({ ...modalFilter, location: e.target.value })
                  }
                  aria-label="select location"
                >
                  {allLocations.map((loc, i) => (
                    <option key={i} value={loc}>
                      {loc}
                    </option>
                  ))}
                </Select>
              </FormControl>

              <FormControl>
                <FormLabel>Minimum capacity: </FormLabel>
                <NumberInput
                  min={1}
                  value={modalFilter.capacityMin}
                  onChange={(num) =>
                    setModalFilter({
                      ...modalFilter,
                      capacityMin: num,
                    })
                  }
                  aria-label="select minimum capacity"
                >
                  <NumberInputField />
                  <NumberInputStepper>
                    <NumberIncrementStepper />
                    <NumberDecrementStepper />
                  </NumberInputStepper>
                </NumberInput>
              </FormControl>

              <FormControl>
                <FormLabel>Tech enhanced: </FormLabel>
                <label>
                  Yes:
                  <input
                    type="checkbox"
                    checked={modalFilter.isTechEnhanced}
                    onChange={(e) =>
                      setModalFilter({
                        ...modalFilter,
                        isTechEnhanced: e.target.checked,
                      })
                    }
                    aria-label="check tech enhanced"
                  />
                </label>
              </FormControl>
            </VStack>
          </ModalBody>

          <ModalFooter>
            {/* <Button onClick={onClose}>Cancel</Button> */}
            <Button
              onClick={() => {
                onFilter(modalFilter);
                onClose();
              }}
              colorScheme="blue"
              size="md"
            >
              Filter
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
}

export default FilterModal;
